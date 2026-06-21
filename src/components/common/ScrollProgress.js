import { motion } from "framer-motion";
import useScrollProgress from "../../hooks/useScrollProgress";
import "./ScrollProgress.css";

export default function ScrollProgress() {
  const { progress } = useScrollProgress();
  return (
    <div className="scroll-progress-track">
      <motion.div
        className="scroll-progress-bar"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
