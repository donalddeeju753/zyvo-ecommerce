// src/components/Newsletter/Newsletter.js
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePaperAirplane, HiOutlineCheckCircle } from "react-icons/hi2";
import "./Newsletter.css";

const modelImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop&crop=center",
    grid: { col: 1, row: 1 },
    size: { width: '220px', height: '300px' },
    opacity: 0.15,
    delay: 0,
    rotate: -3
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 2, row: 1 },
    size: { width: '180px', height: '250px' },
    opacity: 0.12,
    delay: 0.3,
    rotate: 4
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 3, row: 1 },
    size: { width: '200px', height: '280px' },
    opacity: 0.14,
    delay: 0.5,
    rotate: -5
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 4, row: 1 },
    size: { width: '170px', height: '240px' },
    opacity: 0.11,
    delay: 0.8,
    rotate: 6
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=600&fit=crop&crop=center",
    grid: { col: 5, row: 1 },
    size: { width: '190px', height: '260px' },
    opacity: 0.13,
    delay: 1.0,
    rotate: -4
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=600&fit=crop&crop=center",
    grid: { col: 1, row: 2 },
    size: { width: '160px', height: '220px' },
    opacity: 0.10,
    delay: 1.2,
    rotate: 5
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop&crop=center",
    grid: { col: 2, row: 2 },
    size: { width: '200px', height: '280px' },
    opacity: 0.12,
    delay: 1.5,
    rotate: -6
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=600&fit=crop&crop=center",
    grid: { col: 3, row: 2 },
    size: { width: '180px', height: '250px' },
    opacity: 0.11,
    delay: 1.8,
    rotate: 7
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop&crop=center",
    grid: { col: 4, row: 2 },
    size: { width: '210px', height: '290px' },
    opacity: 0.14,
    delay: 2.0,
    rotate: -3
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=600&fit=crop&crop=center",
    grid: { col: 5, row: 2 },
    size: { width: '170px', height: '230px' },
    opacity: 0.09,
    delay: 2.3,
    rotate: 4
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 1, row: 3 },
    size: { width: '190px', height: '260px' },
    opacity: 0.11,
    delay: 2.5,
    rotate: -5
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop&crop=center",
    grid: { col: 2, row: 3 },
    size: { width: '180px', height: '250px' },
    opacity: 0.13,
    delay: 2.8,
    rotate: 3
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 3, row: 3 },
    size: { width: '200px', height: '280px' },
    opacity: 0.12,
    delay: 3.0,
    rotate: -4
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 4, row: 3 },
    size: { width: '170px', height: '240px' },
    opacity: 0.10,
    delay: 3.3,
    rotate: 6
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 5, row: 3 },
    size: { width: '190px', height: '260px' },
    opacity: 0.11,
    delay: 3.5,
    rotate: -2
  },
  {
    id: 16,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=600&fit=crop&crop=center",
    grid: { col: 1, row: 4 },
    size: { width: '200px', height: '280px' },
    opacity: 0.13,
    delay: 3.8,
    rotate: 5
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=600&fit=crop&crop=center",
    grid: { col: 2, row: 4 },
    size: { width: '160px', height: '220px' },
    opacity: 0.09,
    delay: 4.0,
    rotate: -6
  },
  {
    id: 18,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop&crop=center",
    grid: { col: 3, row: 4 },
    size: { width: '180px', height: '250px' },
    opacity: 0.11,
    delay: 4.3,
    rotate: 4
  },
  {
    id: 19,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=600&fit=crop&crop=center",
    grid: { col: 4, row: 4 },
    size: { width: '210px', height: '290px' },
    opacity: 0.14,
    delay: 4.5,
    rotate: -3
  },
  {
    id: 20,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop&crop=center",
    grid: { col: 5, row: 4 },
    size: { width: '170px', height: '230px' },
    opacity: 0.10,
    delay: 4.8,
    rotate: 5
  },
  {
    id: 21,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=600&fit=crop&crop=center",
    grid: { col: 1, row: 5 },
    size: { width: '180px', height: '250px' },
    opacity: 0.12,
    delay: 5.0,
    rotate: -5
  },
  {
    id: 22,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 2, row: 5 },
    size: { width: '200px', height: '280px' },
    opacity: 0.11,
    delay: 5.3,
    rotate: 3
  },
  {
    id: 23,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop&crop=center",
    grid: { col: 3, row: 5 },
    size: { width: '190px', height: '260px' },
    opacity: 0.13,
    delay: 5.5,
    rotate: -4
  },
  {
    id: 24,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=600&fit=crop&crop=center",
    grid: { col: 4, row: 5 },
    size: { width: '170px', height: '240px' },
    opacity: 0.10,
    delay: 5.8,
    rotate: 6
  }
];

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section className="section newsletter" id="newsletter">
      {/* Background Model Images - Box Collage Style */}
      <div className="newsletter__bg-models" aria-hidden="true">
        <div className="newsletter__bg-grid">
          {modelImages.map((model) => (
            <motion.div
              key={model.id}
              className="newsletter__bg-item"
              style={{
                gridColumn: model.grid.col,
                gridRow: model.grid.row,
                width: model.size.width,
                height: model.size.height,
                justifySelf: 'center',
                alignSelf: 'center',
                opacity: 0,
                transform: `rotate(${model.rotation}deg)`,
              }}
              animate={{
                opacity: [0, model.opacity, model.opacity * 1.3, model.opacity, 0],
                scale: [0.85, 1, 1.05, 1, 0.85],
                y: [20, 0, -10, 0, 20],
                rotate: [model.rotation - 2, model.rotation, model.rotation + 2, model.rotation, model.rotation - 2],
              }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "easeInOut",
                delay: model.delay,
                times: [0, 0.15, 0.35, 0.7, 1],
              }}
            >
              <div className="newsletter__bg-item-inner">
                <img 
                  src={model.image} 
                  alt=""
                  loading="lazy"
                />
                <div className="newsletter__bg-item-gradient" />
                <div className="newsletter__bg-item-border" />
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Decorative overlay */}
        <div className="newsletter__bg-overlay" />
      </div>

      {/* Main Content */}
      <div className="container">
        <motion.div
          className="newsletter__card glass-dark"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="newsletter__card-gradient" />

          <span className="section-eyebrow newsletter__eyebrow">Stay in the Loop</span>
          <h2 className="newsletter__title">
            Get <span className="text-gradient">10% Off</span> Your Next Order
          </h2>
          <p className="newsletter__subtitle">
            Subscribe for exclusive drops, flash sale alerts, and member-only pricing.
            No spam, ever.
          </p>

          <form className="newsletter__form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <motion.button
              type="submit"
              className="btn btn-primary newsletter__btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.span
                    key="done"
                    className="newsletter__btn-inner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    <HiOutlineCheckCircle /> Subscribed
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    className="newsletter__btn-inner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    Subscribe <HiOutlinePaperAirplane />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>
          <p className="newsletter__fineprint">
            By subscribing you agree to our Terms & Privacy Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}