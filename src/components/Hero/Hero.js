// src/components/Hero/Hero.js
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineArrowRight, HiOutlinePlay } from "react-icons/hi";
import { HiOutlineShieldCheck, HiOutlineTruck, HiOutlineSparkles } from "react-icons/hi2";
import "./Hero.css";

const stats = [
  { value: "120K+", label: "Happy Customers" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "850+", label: "Premium Brands" },
  { value: "24/7", label: "Live Support" },
];

// Left side model images
const modelImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=600&fit=crop&crop=center",
    alt: "Model 1"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400&h=600&fit=crop&crop=center",
    alt: "Model 2"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop&crop=center",
    alt: "Model 3"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=600&fit=crop&crop=center",
    alt: "Model 4"
  }
];

// Right side brand products
const brandProducts = [
  {
    id: 1,
    brand: "ZARA",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop&crop=center",
    tag: "Summer Collection",
    type: "featured"
  },
  {
    id: 2,
    brand: "ROLEX",
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=400&h=500&fit=crop&crop=center",
    tag: "Luxury Timepiece",
    type: "watch"
  },
  {
    id: 3,
    brand: "PUMA",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=500&fit=crop&crop=center",
    tag: "",
    type: "sneaker"
  },
  {
    id: 4,
    brand: "ZARA",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=800&fit=crop&crop=center",
    tag: "New Arrival",
    type: "featured"
  },
  {
    id: 5,
    brand: "ROLEX",
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&h=500&fit=crop&crop=center",
    tag: "Classic Collection",
    type: "watch"
  },
  {
    id: 6,
    brand: "PUMA",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&crop=center",
    tag: "",
    type: "sneaker"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const [currentModelIndex, setCurrentModelIndex] = useState(0);
  const [currentBrandIndex, setCurrentBrandIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentModelIndex((prev) => (prev + 1) % modelImages.length);
      setCurrentBrandIndex((prev) => (prev + 1) % brandProducts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Get current images
  const currentModel = modelImages[currentModelIndex];
  const currentBrand = brandProducts[currentBrandIndex];
  
  // Get next brand for preview
  const nextBrandIndex = (currentBrandIndex + 1) % brandProducts.length;
  const nextBrand = brandProducts[nextBrandIndex];

  return (
    <section className="hero" id="home">
      {/* Gradient Background - No bubbles */}
      <div className="hero__bg">
        <div className="hero__gradient hero__gradient--white" />
        <div className="hero__gradient hero__gradient--teal" />
        <div className="hero__gradient hero__gradient--orange" />
        <div className="hero__gradient hero__gradient--teal-light" />
        <div className="hero__gradient-overlay" />
      </div>

      {/* Model Images - Left side slideshow */}
      <div className="hero__models">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentModel.id}
            className="hero__model hero__model--1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 0.6, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img 
              src={currentModel.image} 
              alt={currentModel.alt} 
            />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div 
            key={currentModel.id + 1}
            className="hero__model hero__model--2"
            initial={{ opacity: 0, x: -20, y: 20 }}
            animate={{ opacity: 0.4, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <img 
              src={modelImages[(currentModelIndex + 1) % modelImages.length].image} 
              alt="Model" 
            />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div 
            key={currentModel.id + 2}
            className="hero__model hero__model--3"
            initial={{ opacity: 0, x: -20, y: -20 }}
            animate={{ opacity: 0.3, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 20, y: 20 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <img 
              src={modelImages[(currentModelIndex + 2) % modelImages.length].image} 
              alt="Model" 
            />
          </motion.div>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div 
            key={currentModel.id + 3}
            className="hero__model hero__model--4"
            initial={{ opacity: 0, x: -30, y: -10 }}
            animate={{ opacity: 0.25, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 30, y: 10 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            <img 
              src={modelImages[(currentModelIndex + 3) % modelImages.length].image} 
              alt="Model" 
            />
          </motion.div>
        </AnimatePresence>

        {/* Slide indicator dots - Left */}
        <div className="hero__slide-dots hero__slide-dots--left">
          {modelImages.map((_, idx) => (
            <span
              key={idx}
              className={`hero__slide-dot ${idx === currentModelIndex ? 'hero__slide-dot--active' : ''}`}
              style={{ background: idx === currentModelIndex ? '#00979D' : 'rgba(0,151,157,0.2)' }}
            />
          ))}
        </div>
      </div>

      {/* Brand Showcase - Right side slideshow */}
      <div className="hero__showcase">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentBrand.id}
            className={`hero__product hero__product--${currentBrand.type}`}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img 
              src={currentBrand.image} 
              alt={currentBrand.brand} 
            />
            <div className="hero__product-brand">{currentBrand.brand}</div>
            {currentBrand.tag && (
              <div className="hero__product-tag">{currentBrand.tag}</div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Slide indicator dots - Right */}
        <div className="hero__slide-dots hero__slide-dots--right">
          {brandProducts.map((_, idx) => (
            <span
              key={idx}
              className={`hero__slide-dot ${idx === currentBrandIndex ? 'hero__slide-dot--active' : ''}`}
              style={{ background: idx === currentBrandIndex ? '#F97316' : 'rgba(249,115,22,0.2)' }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="container hero__inner">
        <motion.div
          className="section-eyebrow hero__eyebrow"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <HiOutlineSparkles /> New season collection is live
        </motion.div>

        <motion.h1
          className="hero__title"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          <span className="hero__brand-name">ZYVO</span>
          <span className="hero__title-line">Shop the future,</span>
          <span className="hero__title-line text-gradient">today.</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          Curated electronics, fashion, and lifestyle gear delivered with a
          premium experience — from browsing to your doorstep.
        </motion.p>

        <motion.div
          className="hero__features"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2.5}
        >
          <div className="hero__feature">
            <span className="hero__feature-icon">✦</span>
            <span className="hero__feature-text">Curated Collections</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon">✦</span>
            <span className="hero__feature-text">Premium Quality</span>
          </div>
          <div className="hero__feature">
            <span className="hero__feature-icon">✦</span>
            <span className="hero__feature-text">Seamless Experience</span>
          </div>
        </motion.div>

        <motion.div
          className="hero__ctas"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <a href="#products" className="btn btn-primary hero__cta-primary">
            Shop Now <HiOutlineArrowRight />
          </a>
          <button className="btn btn-outline hero__play-btn">
            <span className="hero__play-icon">
              <HiOutlinePlay />
            </span>
            Watch Story
          </button>
        </motion.div>

        <motion.div
          className="hero__trust"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          <span className="hero__trust-item">
            <HiOutlineShieldCheck /> Secure Checkout
          </span>
          <span className="hero__trust-item">
            <HiOutlineTruck /> Free Worldwide Shipping
          </span>
        </motion.div>

        <motion.div
          className="hero__stats"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={5}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="hero__stat"
              whileHover={{ y: -4 }}
            >
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-cue"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span />
      </motion.div>
    </section>
  );
}