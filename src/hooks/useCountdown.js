import { useEffect, useState } from 'react';

const secondsUntil = (time) => Math.max(0, Math.ceil((time - Date.now()) / 1000));

/** Live { days, hours, minutes, seconds } until an ISO date, or null once it has passed. */
export function useCountdown(isoDate) {
  const target = Date.parse(isoDate);
  const [left, setLeft] = useState(() => secondsUntil(target));

  useEffect(() => {
    const timer = setInterval(() => setLeft(secondsUntil(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  if (!Number.isFinite(left) || left === 0) return null;
  return {
    days: Math.floor(left / 86400),
    hours: Math.floor(left / 3600) % 24,
    minutes: Math.floor(left / 60) % 60,
    seconds: left % 60,
  };
}
