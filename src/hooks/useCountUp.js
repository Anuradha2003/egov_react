import { useState, useEffect } from "react";

export default function useCountUp(target, duration = 2000, decimals = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    // Don't animate if target is still 0 (inView hasn't triggered yet)
    if (target === 0) {
      setValue(0);
      return;
    }

    const steps = 60;
    const stepTime = duration / steps;
    const inc = target / steps;
    let cur = 0;

    const timer = setInterval(() => {
      cur += inc;
      if (cur >= target) {
        cur = target;
        clearInterval(timer);
      }
      setValue(parseFloat(cur.toFixed(decimals)));
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration, decimals]); // re-runs when target flips 0 → real number

  return value;
}