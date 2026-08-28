import { useState, useEffect } from 'react';

export const useMouseParallax = (factor = 0.05) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) * factor;
      const y = (e.clientY - innerHeight / 2) * factor;
      setOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [factor]);

  return offset;
};
