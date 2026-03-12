import { useEffect, useState } from "react";

const AnimatedStat = ({ value, label, accent }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    setDisplayValue(0);
    frameId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <div className="rounded-[28px] border border-white/40 bg-white/12 p-5 backdrop-blur-sm">
      <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${accent}`}>{label}</p>
      <p className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">{displayValue}</p>
    </div>
  );
};

export default AnimatedStat;
