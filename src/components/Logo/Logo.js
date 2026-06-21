// src/components/Logo/Logo.js
import { motion } from "framer-motion";
import "./Logo.css";

export default function Logo({ size = "md", showWordmark = true, dark = false }) {
  const sizeMap = {
    sm: { fontSize: "18px", gap: "6px", iconSize: 28 },
    md: { fontSize: "24px", gap: "8px", iconSize: 38 },
    lg: { fontSize: "32px", gap: "12px", iconSize: 48 },
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`zyvo-logo ${dark ? "zyvo-logo--dark" : "zyvo-logo--light"}`}
      style={{ gap: currentSize.gap, display: 'inline-flex', alignItems: 'center' }}
    >
      {/* Logo mark with working 3-second loop */}
      <div
        className="zyvo-logo__mark"
        style={{ width: currentSize.iconSize, height: currentSize.iconSize, flexShrink: 0, marginRight: '2px' }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 240 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block' }}
        >
          <defs>
            <linearGradient id="zyvoGrad" x1="40" y1="40" x2="200" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00979D" />
              <stop offset="50%" stopColor="#00979D" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>

          {/* Z Shape - Morphing every 3 seconds */}
          <motion.path
            d="M50 60 L190 60 L60 180 L200 180"
            stroke="url(#zyvoGrad)"
            strokeWidth="28"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 1, 0],
              opacity: [0, 1, 1, 0],
              d: [
                "M50 60 L190 60 L60 180 L200 180",
                "M60 70 L180 70 L70 170 L180 170",
                "M50 60 L190 60 L60 180 L200 180"
              ]
            }}
            transition={{
              pathLength: { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.7, 1] },
              opacity: { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.2, 0.8, 1] },
              d: { duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 1] }
            }}
          />

          {/* Diamond - Scaling every 3 seconds */}
          <motion.polygon
            points="120,40 148,60 120,80 92,60"
            fill="#00979D"
            animate={{
              scale: [1, 1.2, 0.8, 1],
              rotate: [0, 10, -10, 0],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.33, 0.66, 1],
            }}
          />

          {/* Dot - Pulsing every 3 seconds */}
          <motion.circle
            cx="120"
            cy="180"
            r="6"
            fill="#F97316"
            animate={{
              r: [6, 10, 4, 6],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.33, 0.66, 1],
            }}
          />

          {/* Corner accent 1 */}
          <motion.circle
            cx="50"
            cy="60"
            r="4"
            fill="#00979D"
            animate={{
              r: [4, 10, 4],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 0.3,
            }}
          />

          {/* Corner accent 2 */}
          <motion.circle
            cx="200"
            cy="180"
            r="4"
            fill="#F97316"
            animate={{
              r: [4, 10, 4],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 0.6,
            }}
          />

          {/* Corner accent 3 */}
          <motion.circle
            cx="190"
            cy="60"
            r="4"
            fill="#00979D"
            animate={{
              r: [4, 8, 4],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 0.9,
            }}
          />

          {/* Corner accent 4 */}
          <motion.circle
            cx="60"
            cy="180"
            r="4"
            fill="#F97316"
            animate={{
              r: [4, 8, 4],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 1.2,
            }}
          />

          {/* Floating particle 1 */}
          <motion.circle
            cx="80"
            cy="120"
            r="3"
            fill="#00979D"
            animate={{
              y: [120, 105, 120],
              x: [80, 85, 80],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 0.2,
            }}
          />

          {/* Floating particle 2 */}
          <motion.circle
            cx="160"
            cy="100"
            r="3"
            fill="#F97316"
            animate={{
              y: [100, 85, 100],
              x: [160, 155, 160],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 0.6,
            }}
          />

          {/* Floating particle 3 */}
          <motion.circle
            cx="100"
            cy="150"
            r="2"
            fill="#00979D"
            animate={{
              y: [150, 140, 150],
              x: [100, 95, 100],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 1.0,
            }}
          />

          {/* Floating particle 4 */}
          <motion.circle
            cx="140"
            cy="130"
            r="2"
            fill="#F97316"
            animate={{
              y: [130, 120, 130],
              x: [140, 145, 140],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.5, 1],
              delay: 0.4,
            }}
          />
        </svg>
      </div>

      {/* Letters */}
      <div className="zyvo-logo__letters" style={{ display: 'flex', alignItems: 'center' }}>
        {["Z", "Y", "V", "O"].map((letter, i) => (
          <motion.span
            key={i}
            className="zyvo-logo__letter"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: i * 0.08,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -3,
              color: i % 2 === 0 ? '#00979D' : '#F97316',
              transition: { duration: 0.2 },
            }}
            style={{
              fontSize: currentSize.fontSize,
              color: dark ? '#ffffff' : '#0f172a',
              fontWeight: 800,
              lineHeight: 1,
              display: 'inline-block',
              transition: 'all 0.2s ease',
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      {/* Wordmark */}
      {showWordmark && (
        <motion.span
          className="zyvo-logo__wordmark"
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.4,
            delay: 0.4,
            ease: "easeOut",
          }}
          style={{
            fontSize: `calc(${currentSize.fontSize} * 0.45)`,
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#00979D',
            opacity: 0.5,
            marginLeft: '6px',
            paddingLeft: '8px',
            borderLeft: '1.5px solid rgba(0, 151, 157, 0.12)',
            transition: 'opacity 0.3s ease',
          }}
        >
          Premium
        </motion.span>
      )}
    </div>
  );
}