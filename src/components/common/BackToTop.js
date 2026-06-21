import { AnimatePresence, motion } from "framer-motion";
import { HiArrowUp } from "react-icons/hi2";
import useScrollProgress from "../../hooks/useScrollProgress";
import "./BackToTop.css";

export default function BackToTop() {
  const { scrolled } = useScrollProgress();

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.button
          className="back-to-top"
          aria-label="Back to top"
          onClick={handleClick}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.92 }}
        >
          <HiArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
