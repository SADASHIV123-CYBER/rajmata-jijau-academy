import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const toDevanagari = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);

export default function Counter({ value, suffix = "+", duration = 1600, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let frame;
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (ref.current) ref.current.textContent = toDevanagari(Math.round(value * eased)) + suffix;
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration, suffix]);

  return (
    <span ref={ref} className={className}>
      {toDevanagari(0) + suffix}
    </span>
  );
}
