import { useEffect, useState } from 'react';

export default function AnimatedCounter({ value, duration = 1200, suffix = '' }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const numeric = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(numeric)) { setDisplay(value); return; }
    let start = 0;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) {
        setDisplay(numeric);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{display}{suffix}</span>;
}