"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function CountStat({ value = 0, suffix = "", label = "", duration = 6000 }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);

  const reduceMotion = useMemo(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    const startTs = performance.now();
    const startVal = 0;
    const endVal = Number(value) || 0;

    const tick = (ts) => {
      const t = Math.min(1, (ts - startTs) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setDisplay(Math.round(startVal + (endVal - startVal) * eased));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => rafRef.current && cancelAnimationFrame(rafRef.current);
  }, [value, duration, reduceMotion]);

  return (
    <div className="stat">
      <div className="value">
        {display}{suffix}
      </div>
      <div className="label">{label}</div>
    </div>
  );
}
