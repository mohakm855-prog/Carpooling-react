import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export default function CountdownTimer({ expiryIso, onExpire }) {
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, new Date(expiryIso).getTime() - Date.now())
  );

  useEffect(() => {
    const id = setInterval(() => {
      const ms = Math.max(0, new Date(expiryIso).getTime() - Date.now());
      setRemaining(ms);
      if (ms === 0) {
        clearInterval(id);
        onExpire?.();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [expiryIso, onExpire]);

  const mins = Math.floor(remaining / 60000);
  const secs = Math.floor((remaining % 60000) / 1000);

  return (
    <span className="badge rounded-pill text-bg-warning d-inline-flex align-items-center gap-1 px-3 py-2">
      <Clock size={14} />
      {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')} left
    </span>
  );
}