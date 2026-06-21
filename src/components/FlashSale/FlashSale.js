// src/components/FlashSale/FlashSale.js
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HiOutlineBolt, 
  HiOutlineFire, 
  HiOutlineClock, 
  HiOutlineShoppingCart,
  HiOutlineArrowRight
} from "react-icons/hi2";
import useCountdown from "../../hooks/useCountdown";
import products from "../../data/products";
import { formatPrice, pad } from "../../utils/format";
import "./FlashSale.css";

const flashProducts = [
  {
    ...products[0],
    sold: 78,
    originalPrice: 1299.99,
    tag: "🔥 Hot Deal",
    discount: 40
  },
  {
    ...products[7],
    sold: 45,
    originalPrice: 219.99,
    tag: "⚡ Flash Sale",
    discount: 30
  },
  {
    ...products[13],
    sold: 92,
    originalPrice: 549.99,
    tag: "🎯 Best Price",
    discount: 35
  },
  {
    ...products[19],
    sold: 60,
    originalPrice: 269.99,
    tag: "✨ Limited Stock",
    discount: 25
  },
  {
    ...products[3],
    sold: 55,
    originalPrice: 2799.99,
    tag: "💎 Premium Deal",
    discount: 20
  },
  {
    ...products[25],
    sold: 38,
    originalPrice: 299.99,
    tag: "🎧 Audio Deal",
    discount: 28
  },
  {
    ...products[11],
    sold: 70,
    originalPrice: 169.99,
    tag: "👔 Fashion Drop",
    discount: 32
  },
  {
    ...products[17],
    sold: 82,
    originalPrice: 849.99,
    tag: "🖥️ Gaming Gear",
    discount: 38
  }
];

// Background images for fade transition - Fashion/Shopping theme
const bgImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=600&fit=crop&crop=center",
    alt: "Zara fashion model"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=600&fit=crop&crop=center",
    alt: "Fashion model with shopping bag"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&h=600&fit=crop&crop=center",
    alt: "Elegant fashion model"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&h=600&fit=crop&crop=center",
    alt: "Fashion model in white"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1200&h=600&fit=crop&crop=center",
    alt: "Stylish fashion model"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1200&h=600&fit=crop&crop=center",
    alt: "Fashion model with bag"
  }
];

function TimeBox({ value, label }) {
  return (
    <div className="flash-timer__box">
      <span className="flash-timer__value">{pad(value)}</span>
      <span className="flash-timer__label">{label}</span>
    </div>
  );
}

export default function FlashSale() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const timerRef = useRef(null);
  const bgTimerRef = useRef(null);
  const textTimerRef = useRef(null);
  const { hours, minutes, seconds } = useCountdown(9);

  const totalSlides = flashProducts.length;
  const totalBgImages = bgImages.length;

  const goToSlide = (index) => {
    if (index === currentIndex) return;
    setCurrentIndex(index);
  };

  const nextSlide = () => {
    const next = (currentIndex + 1) % totalSlides;
    goToSlide(next);
  };

  // Auto-slide products every 3 seconds
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(nextSlide, 3000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentIndex, isPaused]);

  // Background image fade transition every 4 seconds
  useEffect(() => {
    bgTimerRef.current = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % totalBgImages);
    }, 4000);

    return () => {
      if (bgTimerRef.current) {
        clearInterval(bgTimerRef.current);
        bgTimerRef.current = null;
      }
    };
  }, []);

  // Text animation loop every 10 seconds
  useEffect(() => {
    textTimerRef.current = setInterval(() => {
      setAnimationKey(prev => prev + 1);
    }, 10000);

    return () => {
      if (textTimerRef.current) {
        clearInterval(textTimerRef.current);
        textTimerRef.current = null;
      }
    };
  }, []);

  const currentProduct = flashProducts[currentIndex];
  const discountPercentage = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);
  const currentBgImage = bgImages[bgIndex];

  const titleText = "FLASH SALE";
  const subtitleText = "ENDS SOON";

  return (
    <section 
      className="section flash-sale" 
      id="flash-sale"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image with Fade Transition */}
      <div className="flash-sale__bg-image" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.div
            key={bgIndex}
            className="flash-sale__bg-image-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <img 
              src={currentBgImage.image} 
              alt={currentBgImage.alt}
              loading="lazy"
            />
            <div className="flash-sale__bg-image-gradient" />
          </motion.div>
        </AnimatePresence>
        
        {/* Background overlay */}
        <div className="flash-sale__bg-image-overlay" />
      </div>

      {/* Background Effects - Glows */}
      <div className="flash-sale__bg-effects">
        <div className="flash-sale__bg-glow flash-sale__bg-glow--1" />
        <div className="flash-sale__bg-glow flash-sale__bg-glow--2" />
        <div className="flash-sale__bg-glow flash-sale__bg-glow--3" />
      </div>

      <div className="container">
        <div className="flash-sale__wrapper">
          {/* Content */}
          <div className="flash-sale__content">
            <div className="flash-sale__badges">
              <span className="flash-sale__badge flash-sale__badge--special">
                <HiOutlineFire /> SPECIAL OFFER
              </span>
              <span className="flash-sale__live-badge">
                <span className="flash-sale__live-dot" />
                LIVE
              </span>
            </div>

            <div className="flash-sale__animated-title" key={animationKey}>
              {titleText.split('').map((char, index) => (
                <motion.span
                  key={index}
                  className="flash-sale__animated-char"
                  initial={{ opacity: 0, y: 50, rotateX: 90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{
                    scale: 1.2,
                    color: '#F97316',
                    transition: { duration: 0.2 }
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            <div className="flash-sale__animated-subtitle" key={animationKey + 100}>
              {subtitleText.split('').map((char, index) => (
                <motion.span
                  key={index}
                  className="flash-sale__animated-char-sub"
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.3 + index * 0.03,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  whileHover={{
                    scale: 1.15,
                    color: '#4dd9de',
                    transition: { duration: 0.2 }
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </div>

            <motion.div 
              className="flash-sale__discount-banner"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <span className="flash-sale__discount-label">UP TO</span>
              <span className="flash-sale__discount-value">75%</span>
              <span className="flash-sale__discount-suffix">OFF</span>
            </motion.div>

            <motion.p 
              className="flash-sale__description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              Grab these exclusive deals before they're gone. 
              Limited time offers on premium products.
            </motion.p>

            <motion.div 
              className="flash-sale__cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <a href="#products" className="btn btn-primary flash-sale__cta-btn">
                SHOP NOW <HiOutlineArrowRight />
              </a>
            </motion.div>

            <div className="flash-timer">
              <div className="flash-timer__label-wrap">
                <HiOutlineClock className="flash-timer__icon" />
                <span className="flash-timer__label-text">Ends in</span>
              </div>
              <div className="flash-timer__boxes">
                <TimeBox value={hours} label="Hours" />
                <span className="flash-timer__colon">:</span>
                <TimeBox value={minutes} label="Min" />
                <span className="flash-timer__colon">:</span>
                <motion.div
                  key={seconds}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="flash-timer__seconds-wrap"
                >
                  <TimeBox value={seconds} label="Sec" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Product Display */}
          <div className="flash-sale__product-display">
            <div className="flash-sale__progress">
              <motion.div
                key={currentIndex}
                className="flash-sale__progress-bar"
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ 
                  duration: 3, 
                  ease: "linear",
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="flash-sale__product"
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -30 }}
                transition={{ 
                  duration: 0.5, 
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="flash-sale__product-spotlight">
                  <div className="flash-sale__product-spotlight-inner" />
                  <div className="flash-sale__product-spotlight-ring" />
                </div>

                <div className="flash-sale__product-layout">
                  <div className="flash-sale__product-image-wrap">
                    <img src={currentProduct.image} alt={currentProduct.title} />
                    <div className="flash-sale__product-discount">
                      -{discountPercentage}%
                    </div>
                    <div className="flash-sale__product-tag">{currentProduct.tag}</div>
                  </div>

                  <div className="flash-sale__product-details">
                    <span className="flash-sale__product-category">{currentProduct.category}</span>
                    <h3 className="flash-sale__product-title">{currentProduct.title}</h3>
                    
                    <div className="flash-sale__product-price">
                      <span className="flash-sale__product-current">{formatPrice(currentProduct.price)}</span>
                      <span className="flash-sale__product-old">{formatPrice(currentProduct.originalPrice)}</span>
                    </div>

                    <div className="flash-sale__product-progress">
                      <div className="flash-sale__product-progress-track">
                        <motion.div
                          className="flash-sale__product-progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${currentProduct.sold}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                      <span className="flash-sale__product-sold">{currentProduct.sold}% claimed</span>
                    </div>

                    <button className="flash-sale__product-cart">
                      <HiOutlineShoppingCart /> Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flash-sale__dots">
              {flashProducts.map((_, idx) => (
                <button
                  key={idx}
                  className={`flash-sale__dot ${idx === currentIndex ? 'flash-sale__dot--active' : ''}`}
                  onClick={() => goToSlide(idx)}
                  aria-label={`Go to product ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flash-sale__counter">
              {currentIndex + 1} / {totalSlides}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}