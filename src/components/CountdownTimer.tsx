import { useEffect, useState } from 'react';

// Arrival at Rock House, Sri Lanka time
const WEDDING = new Date('2027-03-19T16:00:00+05:30').getTime();

export function CountdownTimer() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const isPast = now >= WEDDING;
  const total = Math.floor(Math.abs(WEDDING - now) / 1000);
  const days = Math.floor(total / 86400);
  const rest = [
    { label: 'Hours', value: Math.floor((total % 86400) / 3600) },
    { label: 'Minutes', value: Math.floor((total % 3600) / 60) },
    { label: 'Seconds', value: total % 60 },
  ];

  return (
    <div className="count">
      <h2 className="title">{isPast ? 'Since the Wedding' : 'Counting Down'}</h2>
      <p className="lede">
        {isPast ? 'Amasha & Tharindu, married for' : 'Until the marriage of Amasha & Tharindu'}
      </p>
      <div className="count__days">
        <strong>{days}</strong>
        <span>{days === 1 ? 'Day' : 'Days'}</span>
      </div>
      <div className="count__rest">
        {rest.map((unit) => (
          <div key={unit.label}>
            <strong>{unit.value.toString().padStart(2, '0')}</strong>
            <span>{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
