import { useMemo } from "react";
import { motion } from "framer-motion";
import "./ParticlesBackground.css";

export default function ParticlesBackground({ count = 24, variant = "light" }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        duration: 10 + Math.random() * 14,
        delay: Math.random() * 8,
        color: i % 2 === 0 ? "var(--teal-light)" : "var(--orange-light)",
      })),
    [count]
  );

  return (
    <div className={`particles particles--${variant}`} aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "-10%", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
