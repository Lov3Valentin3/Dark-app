"use client";

const LIGHT_COLORS = [
  { color: "#FF4444", delay: "0s" },
  { color: "#FFD700", delay: "0.3s" },
  { color: "#4488FF", delay: "0.6s" },
  { color: "#44FF88", delay: "0.9s" },
  { color: "#FF88FF", delay: "1.2s" },
  { color: "#FF4444", delay: "1.5s" },
  { color: "#FFD700", delay: "1.8s" },
  { color: "#4488FF", delay: "2.1s" },
  { color: "#44FF88", delay: "2.4s" },
  { color: "#FF88FF", delay: "2.7s" },
  { color: "#FF4444", delay: "0.2s" },
  { color: "#FFD700", delay: "0.5s" },
  { color: "#4488FF", delay: "0.8s" },
  { color: "#44FF88", delay: "1.1s" },
  { color: "#FF88FF", delay: "1.4s" },
  { color: "#FF4444", delay: "1.7s" },
  { color: "#FFD700", delay: "2.0s" },
  { color: "#4488FF", delay: "2.3s" },
  { color: "#44FF88", delay: "2.6s" },
  { color: "#FF88FF", delay: "2.9s" },
];

export default function TwinkleLights() {
  return (
    <div className="w-full flex items-end overflow-hidden" style={{ height: "30px" }}>
      {LIGHT_COLORS.map((light, i) => (
        <div key={i} className="flex flex-col items-center" style={{ flex: "1" }}>
          <div
            style={{
              width: "2px",
              height: "10px",
              background: "rgba(60,60,60,0.9)",
              margin: "0 auto",
            }}
          />
          <div
            style={{
              width: "12px",
              height: "16px",
              borderRadius: "50% 50% 40% 40%",
              background: light.color,
              boxShadow: `0 0 8px 3px ${light.color}`,
              animation: `twinkle ${1.5 + Math.random()}s ease-in-out infinite`,
              animationDelay: light.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
}
