"use client";
import { useEffect, useState } from "react";

interface Snowflake {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  fontSize: string;
  char: string;
}

const SNOW_CHARS = ["❄", "❅", "❆", "✦", "✧", "·", "•"];

export default function SnowAnimation() {
  const [flakes, setFlakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    const generated: Snowflake[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${6 + Math.random() * 10}s`,
      animationDelay: `${Math.random() * 10}s`,
      fontSize: `${0.6 + Math.random() * 1.2}em`,
      char: SNOW_CHARS[Math.floor(Math.random() * SNOW_CHARS.length)],
    }));
    setFlakes(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            fontSize: flake.fontSize,
            opacity: 0.7,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
