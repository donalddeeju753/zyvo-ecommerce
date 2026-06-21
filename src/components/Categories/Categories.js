// src/components/Categories/Categories.js
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineArrowRight,
} from "react-icons/hi2";
import categories from "../../data/categories";
import "./Categories.css";

// Custom SVG icons for each category
const CategoryIcons = {
  electronics: (props) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="8" y="20" width="48" height="28" rx="4" stroke="currentColor" strokeWidth="2.5"/>
      <rect x="16" y="28" width="32" height="12" rx="2" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="28" cy="34" r="2" fill="currentColor"/>
      <circle cx="36" cy="34" r="2" fill="currentColor"/>
      <path d="M20 48 L44 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M24 52 L40 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="12" y="12" width="6" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
      <rect x="46" y="12" width="6" height="8" rx="1" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
  
  fashion: (props) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 16 L20 10 L32 16 L44 10 L52 16 L48 48 L32 54 L16 48 L12 16Z" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M20 10 L16 22 L32 28 L48 22 L44 10" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M16 22 L16 40 L32 46 L48 40 L48 22" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M32 28 L32 46" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="24" cy="34" r="2" fill="currentColor" opacity="0.5"/>
      <circle cx="40" cy="34" r="2" fill="currentColor" opacity="0.5"/>
      <path d="M24 14 L24 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M40 14 L40 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  
  gaming: (props) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="6" y="20" width="52" height="28" rx="6" stroke="currentColor" strokeWidth="2.5"/>
      <rect x="10" y="24" width="44" height="20" rx="3" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="22" cy="34" r="4" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="42" cy="34" r="4" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="22" cy="34" r="2" fill="currentColor"/>
      <circle cx="42" cy="34" r="2" fill="currentColor"/>
      <path d="M32 28 L32 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M32 38 L32 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <rect x="28" y="44" width="8" height="4" rx="1" fill="currentColor" opacity="0.3"/>
      <path d="M14 28 L18 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M46 28 L50 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  
  smartHome: (props) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M32 8 L8 26 L12 30 L32 16 L52 30 L56 26 L32 8Z" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M12 30 L12 48 L20 54 L20 38 L44 38 L44 54 L52 48 L52 30" stroke="currentColor" strokeWidth="2.5"/>
      <rect x="24" y="42" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="2.5"/>
      <rect x="28" y="46" width="8" height="4" rx="1" fill="currentColor" opacity="0.3"/>
      <circle cx="18" cy="36" r="2" fill="currentColor" opacity="0.4"/>
      <circle cx="46" cy="36" r="2" fill="currentColor" opacity="0.4"/>
      <path d="M32 22 L32 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M28 26 L36 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  
  accessories: (props) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="32" cy="32" r="16" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="32" cy="32" r="2" fill="currentColor"/>
      <path d="M32 16 L32 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M32 48 L32 54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M16 32 L10 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M48 32 L54 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 20 L16 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M44 20 L48 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 44 L16 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M44 44 L48 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.3"/>
    </svg>
  ),
  
  sports: (props) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="32" cy="28" r="14" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M18 28 L46 28" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M32 14 L32 42" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M24 20 L40 36" stroke="currentColor" strokeWidth="2.5"/>
      <path d="M40 20 L24 36" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="32" cy="28" r="4" fill="currentColor" opacity="0.3"/>
      <path d="M28 48 L36 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M30 52 L34 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M12 28 L8 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M52 28 L56 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M18 18 L14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M46 18 L50 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
};

function CategoryCard({ cat, index, activeCategory, setActiveCategory }) {
  const ref = useRef(null);
  const isActive = activeCategory === cat.id;
  const IconComponent = CategoryIcons[cat.icon];

  const handleClick = () => {
    const section = document.getElementById('products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      sessionStorage.setItem('selectedCategory', cat.name);
      window.dispatchEvent(new CustomEvent('categoryChange', { detail: { category: cat.name } }));
    }
  };

  const handleMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -8;
    const rotateY = ((x - rect.width / 2) / rect.width) * 8;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleLeave = () => {
    const card = ref.current;
    if (card) card.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateY(0)";
    setActiveCategory(null);
  };

  return (
    <motion.div
      ref={ref}
      className={`cat-card ${isActive ? "cat-card--active" : ""}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={() => setActiveCategory(cat.id)}
      onClick={handleClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ 
        borderColor: isActive ? cat.color : 'rgba(15, 23, 42, 0.06)',
        boxShadow: isActive ? `0 0 0 2px ${cat.color}20, 0 12px 35px ${cat.color}20` : 'var(--shadow-soft)'
      }}
    >
      <div 
        className="cat-card__glow" 
        style={{ 
          background: cat.color,
          opacity: isActive ? 0.35 : 0
        }} 
      />
      
      <div 
        className="cat-card__icon" 
        style={{ 
          color: cat.color,
          background: isActive ? `${cat.color}15` : 'rgba(15, 23, 42, 0.04)'
        }}
      >
        <IconComponent />
      </div>
      
      <h3 className="cat-card__title">{cat.name}</h3>
      <p className="cat-card__count">{cat.count} items</p>
      
      <div className="cat-card__arrow">
        <HiOutlineArrowRight size={14} />
      </div>
      
      <div className="cat-card__hover-bg" style={{ background: cat.color }} />
    </motion.div>
  );
}

export default function Categories() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <section className="section categories" id="categories">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">Explore</span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Discover premium products across six curated categories
            </p>
          </div>
          <a href="#products" className="categories__view-all">
            View All <HiOutlineArrowRight />
          </a>
        </div>

        <div className="cat-grid">
          {categories.map((cat, i) => (
            <CategoryCard 
              key={cat.id} 
              cat={cat} 
              index={i} 
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
}