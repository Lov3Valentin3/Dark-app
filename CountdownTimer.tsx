"use client";
import { useEffect, useState } from "react";

function getChristmasCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  let christmas = new Date(year, 11, 25, 0, 0, 0);
  if (now > christmas) {
    christmas = new Date(year + 1, 11, 25, 0, 0, 0);
  }
  const diff = christmas.getTime() - now.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

export default function CountdownTimer() {
  const [countdown, setCountdown] = useState(getChristmasCountdown());

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getChristmasCountdown());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <div className="text-center">
      <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center justify-center gap-2">
        🎄 Until Christmas Morning 🎄
      </h3>
      <div className="flex gap-3 justify-center flex-wrap">
        {units.map(({ label, value }) => (
          <div key={label} className="countdown-digit">
            <div className="text-3xl font-bold text-white" style={{ fontFamily: "monospace" }}>
              {String(value).padStart(2, "0")}
            </div>
            <div className="text-xs text-yellow-300 mt-1 uppercase tracking-wider">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
