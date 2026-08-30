import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal.js";

/**
 * Animates counting up to `value` once it scrolls into view. Falls back to
 * showing the final value immediately when prefers-reduced-motion is set
 * (handled inside useReveal, which marks visible=true immediately then).
 */
export default function StatCounter({ value, suffix = "", label, duration = 1400 }) {
  const [ref, visible] = useReveal(0.4);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setDisplay(value);
      return undefined;
    }

    let raf;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, duration]);

  return (
    <div className="stat-counter" ref={ref}>
      <div className="stat-counter-value">
        {display.toLocaleString("en-IN")}
        {suffix}
      </div>
      <div className="stat-counter-label">{label}</div>
    </div>
  );
}
