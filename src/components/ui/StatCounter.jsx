import useCountUp from "../../hooks/useCountUp";
import useInView from "../../hooks/useInView";
import { useEffect, useState } from "react";

export default function StatCounter({ target, suffix, decimals = 0 }) {
  const [ref, inView] = useInView(0.3);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);

  const val = useCountUp(started ? target : 0, 2000, decimals);

  return (
    <span ref={ref}>
      {decimals > 0 ? val.toFixed(decimals) : Math.floor(val).toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}