import { useState, useEffect } from 'react';

export const useCounterAnimation = (endValue, duration = 2000, startTrigger = true) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;

    // Parse numeric value if endValue is a string like "10000" or number 10000
    const target = typeof endValue === 'number' ? endValue : parseFloat(endValue) || 0;
    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease-out cubic formula
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeOutCubic * target);
      
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [endValue, duration, startTrigger]);

  return count;
};
