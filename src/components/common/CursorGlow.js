import { motion } from "framer-motion";
import useMousePosition from "../../hooks/useMousePosition";
import "./CursorGlow.css";

export default function CursorGlow() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      className="cursor-glow"
      animate={{ left: x, top: y }}
      transition={{ type: "spring", damping: 28, stiffness: 120, mass: 0.4 }}
      aria-hidden="true"
    />
  );
}
