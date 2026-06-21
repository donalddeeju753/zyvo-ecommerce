// src/components/OfferBanner/OfferBanner.js
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HiOutlineArrowRight, 
  HiOutlineGift, 
  HiOutlineSparkles, 
  HiOutlineClock,
  HiOutlineChevronLeft,
  HiOutlineChevronRight
} from "react-icons/hi2";
import "./OfferBanner.css";

const offers = [
  {
    id: 1,
    brand: "ZARA",
    title: "Summer Collection",
    subtitle: "Premium summer fashion at exclusive prices",
    discount: "40%",
    product: "Summer Dresses",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=500&fit=crop&crop=center",
    badge: "Flash Sale",
    gradient: "linear-gradient(135deg, #0f172a 0%, #00979D30 40%, #1a2a4a 100%)",
    accent: "#00979D",
    brandLogo: "ZARA"
  },
  {
    id: 2,
    brand: "ROLEX",
    title: "Luxury Timepieces",
    subtitle: "Elegant watches crafted for the discerning",
    discount: "30%",
    product: "Luxury Watches",
    image: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&h=500&fit=crop&crop=center",
    badge: "Limited Edition",
    gradient: "linear-gradient(135deg, #0f172a 0%, #F9731630 40%, #1a2a4a 100%)",
    accent: "#F97316",
    brandLogo: "ROLEX"
  },
  {
    id: 3,
    brand: "PUMA",
    title: "Premium Footwear",
    subtitle: "Step into style with our curated collection",
    discount: "25%",
    product: "Designer Sneakers",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&h=500&fit=crop&crop=center",
    badge: "New Arrivals",
    gradient: "linear-gradient(135deg, #0f172a 0%, #00979D25 40%, #1a2a4a 100%)",
    accent: "#00979D",
    brandLogo: "PUMA"
  },
  {
    id: 4,
    brand: "ZARA",
    title: "Smart Fashion",
    subtitle: "Latest trends for the modern lifestyle",
    discount: "35%",
    product: "Trendy Collection",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=500&fit=crop&crop=center",
    badge: "Trending Now",
    gradient: "linear-gradient(135deg, #0f172a 0%, #F9731625 40%, #1a2a4a 100%)",
    accent: "#F97316",
    brandLogo: "ZARA"
  },
  {
    id: 5,
    brand: "ROLEX",
    title: "Classic Collection",
    subtitle: "Timeless elegance for every occasion",
    discount: "20%",
    product: "Classic Watches",
    image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&h=500&fit=crop&crop=center",
    badge: "Premium Collection",
    gradient: "linear-gradient(135deg, #0f172a 0%, #00979D25 40%, #1a2a4a 100%)",
    accent: "#00979D",
    brandLogo: "ROLEX"
  },
  {
    id: 6,
    brand: "PUMA",
    title: "Sportswear",
    subtitle: "Performance meets style in every step",
    discount: "30%",
    product: "Activewear",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=500&fit=crop&crop=center",
    badge: "Sport Collection",
    gradient: "linear-gradient(135deg, #0f172a 0%, #F9731625 40%, #1a2a4a 100%)",
    accent: "#F97316",
    brandLogo: "PUMA"
  }
];

export default function OfferBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const [direction, setDirection] = useState(0);

  const totalSlides = offers.length;

  const goToSlide = (index) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % totalSlides;
    goToSlide(next);
  };

  const prevSlide = () => {
    const prev = (currentIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prev);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentIndex, isPaused]);

  const currentOffer = offers[currentIndex];

  return (
    <section className="section offer-banner">
      <div className="container">
        <div 
          className="offer-banner__wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              className="offer-banner__card"
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ 
                background: currentOffer.gradient,
                borderColor: `${currentOffer.accent}40`
              }}
            >
              {/* Background decorative elements */}
              <div className="offer-banner__bg">
                <div className="offer-banner__circle offer-banner__circle--1" style={{ 
                  background: `radial-gradient(circle, ${currentOffer.accent}50, transparent)`,
                  borderColor: `${currentOffer.accent}20`
                }} />
                <div className="offer-banner__circle offer-banner__circle--2" style={{ 
                  background: `radial-gradient(circle, ${currentOffer.accent}30, transparent)`,
                  borderColor: `${currentOffer.accent}15`
                }} />
              </div>

              {/* Brand Product Image */}
              <div className="offer-banner__image">
                <img src={currentOffer.image} alt={currentOffer.title} loading="lazy" />
                <div className="offer-banner__image-overlay" />
                <div className="offer-banner__brand-badge" style={{ background: currentOffer.accent }}>
                  {currentOffer.brandLogo}
                </div>
                <div className="offer-banner__image-badge" style={{ background: currentOffer.accent }}>
                  {currentOffer.discount} OFF
                </div>
              </div>

              <div className="offer-banner__content">
                {/* Top badges */}
                <div className="offer-banner__badges">
                  <span className="offer-banner__badge offer-banner__badge--flash" style={{ borderColor: `${currentOffer.accent}40`, color: currentOffer.accent }}>
                    <HiOutlineClock /> {currentOffer.badge}
                  </span>
                  <span className="offer-banner__badge offer-banner__badge--limited">
                    <HiOutlineGift /> Limited Time
                  </span>
                </div>

                {/* Main content */}
                <div className="offer-banner__main">
                  <div className="offer-banner__discount-wrap">
                    <span className="offer-banner__discount-label">Save</span>
                    <span className="offer-banner__discount-value" style={{ background: `linear-gradient(135deg, ${currentOffer.accent}, var(--orange))`, WebkitBackgroundClip: 'text' }}>
                      {currentOffer.discount}
                    </span>
                  </div>
                  
                  <h2 className="offer-banner__title">
                    <span className="offer-banner__product-name">{currentOffer.brand}</span>
                    <span className="offer-banner__title-text">{currentOffer.title}</span>
                  </h2>
                  
                  <p className="offer-banner__subtitle">
                    {currentOffer.subtitle}
                  </p>

                  {/* Actions */}
                  <div className="offer-banner__actions">
                    <a href="#products" className="btn btn-primary offer-banner__cta" style={{ 
                      background: `linear-gradient(135deg, ${currentOffer.accent}, var(--orange))`,
                      boxShadow: `0 8px 30px ${currentOffer.accent}40`
                    }}>
                      Shop {currentOffer.brand} <HiOutlineArrowRight />
                    </a>
                    <a href="#newsletter" className="btn btn-outline on-dark offer-banner__cta-outline">
                      <HiOutlineSparkles /> Claim Offer
                    </a>
                  </div>

                  {/* Trust indicators */}
                  <div className="offer-banner__trust">
                    <span className="offer-banner__trust-item">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      Free Shipping
                    </span>
                    <span className="offer-banner__trust-item">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      Secure Checkout
                    </span>
                    <span className="offer-banner__trust-item">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      30-Day Guarantee
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="offer-banner__dots">
            {offers.map((_, idx) => (
              <button
                key={idx}
                className={`offer-banner__dot ${idx === currentIndex ? 'offer-banner__dot--active' : ''}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                style={{ 
                  background: idx === currentIndex ? offers[idx].accent : 'rgba(255,255,255,0.2)'
                }}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            className="offer-banner__arrow offer-banner__arrow--prev"
            onClick={prevSlide}
            aria-label="Previous offer"
          >
            <HiOutlineChevronLeft />
          </button>
          <button
            className="offer-banner__arrow offer-banner__arrow--next"
            onClick={nextSlide}
            aria-label="Next offer"
          >
            <HiOutlineChevronRight />
          </button>

          {/* Auto-slide progress bar */}
          <div className="offer-banner__progress">
            <motion.div
              key={currentIndex}
              className="offer-banner__progress-bar"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ 
                duration: 5, 
                ease: "linear",
              }}
              style={{ background: currentOffer.accent }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}