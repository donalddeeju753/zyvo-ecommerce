// src/components/WhyChooseUs/WhyChooseUs.js
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineTruck,
  HiOutlineShieldCheck,
  HiOutlineArrowPathRoundedSquare,
  HiOutlineChatBubbleLeftRight,
} from "react-icons/hi2";
import "./WhyChooseUs.css";

const features = [
  {
    icon: HiOutlineTruck,
    title: "Fast Delivery",
    desc: "Express shipping in 24-48 hours with real-time tracking on every order.",
    color: "#00979D"
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Secure Payments",
    desc: "Bank-grade encryption keeps every transaction protected end to end.",
    color: "#F97316"
  },
  {
    icon: HiOutlineArrowPathRoundedSquare,
    title: "Easy Returns",
    desc: "Free 30-day returns with instant refunds — no questions asked.",
    color: "#00979D"
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: "24/7 Support",
    desc: "Real humans on live chat, ready to help any hour of the day.",
    color: "#F97316"
  },
];

export default function WhyChooseUs() {
  const [showContent, setShowContent] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const timerRef = useRef(null);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShowContent(false);
            setResetKey(prev => prev + 1);
            
            if (timerRef.current) {
              clearTimeout(timerRef.current);
              timerRef.current = null;
            }
            if (resetTimerRef.current) {
              clearTimeout(resetTimerRef.current);
              resetTimerRef.current = null;
            }

            timerRef.current = setTimeout(() => {
              setShowContent(true);
            }, 2000);

            resetTimerRef.current = setTimeout(() => {
              setShowContent(false);
              setTimeout(() => {
                setShowContent(true);
              }, 2000);
            }, 17000);
          } else {
            if (timerRef.current) {
              clearTimeout(timerRef.current);
              timerRef.current = null;
            }
            if (resetTimerRef.current) {
              clearTimeout(resetTimerRef.current);
              resetTimerRef.current = null;
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('why-choose-us');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, []);

  // Split ZYVO into letters for animation
  const zyvoLetters = ['Z', 'Y', 'V', 'O'];

  return (
    <section className="section why-us" id="why-choose-us">
      <div className="why-us__bg" aria-hidden="true">
        <div className="why-us__glow why-us__glow--1" />
        <div className="why-us__glow why-us__glow--2" />
        <div className="why-us__glow why-us__glow--3" />
      </div>
      <div className="container">
        <AnimatePresence mode="wait">
          {!showContent ? (
            <motion.div
              key={`zyvo-text-${resetKey}`}
              className="why-us__hero-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              exit={{ 
                opacity: 0, 
                scale: 1.5,
                y: -80,
                transition: { duration: 0.6, ease: "easeIn" }
              }}
            >
              <div className="why-us__zyvo-letters">
                {zyvoLetters.map((letter, index) => (
                  <motion.span
                    key={index}
                    className="why-us__zyvo-letter"
                    initial={{ 
                      opacity: 0,
                      y: 80,
                      rotateX: 90,
                      scale: 0.5
                    }}
                    animate={{ 
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      scale: 1
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    whileHover={{
                      scale: 1.2,
                      color: '#F97316',
                      transition: { duration: 0.2 }
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              <motion.div 
                className="why-us__zyvo-line"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />

              <motion.p 
                className="why-us__zyvo-sub"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
              >
                Premium Shopping Experience
              </motion.p>

              {/* Decorative sparkles */}
              <motion.div 
                className="why-us__sparkle why-us__sparkle--1"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                ✦
              </motion.div>
              <motion.div 
                className="why-us__sparkle why-us__sparkle--2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                ✦
              </motion.div>
              <motion.div 
                className="why-us__sparkle why-us__sparkle--3"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                ✦
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key={`content-${resetKey}`}
              className="why-us__content-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className="section-head why-us__head">
                <div>
                  <motion.span 
                    className="section-eyebrow why-us__eyebrow"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    Our Promise
                  </motion.span>
                  
                  <motion.div className="why-us__title-wrapper">
                    <motion.h2 
                      className="section-title why-us__title"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      Why Shop With{" "}
                      <span className="text-gradient">ZYVO</span>
                      <motion.span 
                        className="why-us__title-line"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                      />
                    </motion.h2>
                  </motion.div>
                  
                  <motion.p 
                    className="section-subtitle why-us__subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    Built on trust, backed by service that actually shows up.
                  </motion.p>
                </div>
              </div>

              <div className="why-us__grid">
                {features.map((f, i) => {
                  const Icon = f.icon;
                  return (
                    <motion.div
                      className="why-us__card glass-dark"
                      key={f.title}
                      initial={{ opacity: 0, y: 40, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: 0.6 + i * 0.1,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      whileHover={{ 
                        y: -8,
                        scale: 1.02,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <div className="why-us__card-glow" style={{ background: f.color }} />
                      <motion.div
                        className="why-us__icon"
                        style={{ background: `linear-gradient(135deg, ${f.color}, ${f.color}dd)` }}
                        whileHover={{ 
                          rotate: [0, -15, 15, 0],
                          scale: 1.1,
                          transition: { duration: 0.5 }
                        }}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: 0.8 + i * 0.1,
                          ease: "easeOut"
                        }}
                      >
                        <Icon size={28} />
                      </motion.div>
                      <motion.h3
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
                      >
                        {f.title}
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 1.0 + i * 0.1 }}
                      >
                        {f.desc}
                      </motion.p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}