import { useState, useEffect } from 'react';
import { formatoNumero } from '../utils/formatters';

const AnimatedCounter = ({ value, decimals = 2 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else { setCount(current); }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);
  return <span className="animate-counter">{formatoNumero(count.toFixed(decimals))}</span>;
};

export default AnimatedCounter;
