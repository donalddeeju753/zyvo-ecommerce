import { useState, useEffect, useRef } from "react";

/**
 * Counts down to a target Date. If the target passes, it auto-resets
 * `hoursFromNow` ahead so the flash sale demo never goes stale.
 */
export default function useCountdown(hoursFromNow = 8) {
  const targetRef = useRef(new Date(Date.now() + hoursFromNow * 60 * 60 * 1000));
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetRef.current));

  function getTimeLeft(target) {
    const diff = Math.max(0, target.getTime() - Date.now());
    return {
      hours: Math.floor(diff / (1000 * 60 * 60)),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      total: diff,
    };
  }

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = getTimeLeft(targetRef.current);
      if (remaining.total <= 0) {
        targetRef.current = new Date(Date.now() + hoursFromNow * 60 * 60 * 1000);
      }
      setTimeLeft(getTimeLeft(targetRef.current));
    }, 1000);
    return () => clearInterval(interval);
  }, [hoursFromNow]);

  return timeLeft;
}
