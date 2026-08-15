import { useState, useEffect } from 'react';

export default function Toast({ message, onDone }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setExiting(true), 2500);
    const t2 = setTimeout(() => onDone(), 3000);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className="toast-container">
      <div className={`toast ${exiting ? 'toast--exit' : ''}`}>
        {message}
      </div>
    </div>
  );
}
