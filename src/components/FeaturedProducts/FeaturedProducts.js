// src/components/FeaturedProducts/FeaturedProducts.js
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import products from "../../data/products";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

const filters = ["All", "Electronics", "Fashion", "Gaming", "Smart Home", "Accessories", "Sports"];

export default function FeaturedProducts({ onAddToCart, onQuickView }) {
  const [active, setActive] = useState("All");

  // Listen for category change events from Categories component
  useEffect(() => {
    const handleCategoryChange = (event) => {
      const category = event.detail.category;
      setActive(category);
    };

    window.addEventListener('categoryChange', handleCategoryChange);
    
    // Check sessionStorage for stored category
    const storedCategory = sessionStorage.getItem('selectedCategory');
    if (storedCategory) {
      setActive(storedCategory);
      sessionStorage.removeItem('selectedCategory');
    }

    return () => {
      window.removeEventListener('categoryChange', handleCategoryChange);
    };
  }, []);

  const visible = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  // Scroll to products section when filter changes
  const handleFilterClick = (filter) => {
    setActive(filter);
    const section = document.getElementById('products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="section" id="products">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">Handpicked</span>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">
              Best-sellers and editor's picks, refreshed weekly across every category.
            </p>
          </div>

          <div className="fp-filters">
            {filters.map((f) => (
              <button
                key={f}
                className={`fp-filter-btn ${active === f ? "is-active" : ""}`}
                onClick={() => handleFilterClick(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Category indicator */}
        {active !== "All" && (
          <motion.div 
            className="fp-category-indicator"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="fp-category-indicator__label">Showing:</span>
            <span className="fp-category-indicator__category">{active}</span>
            <span className="fp-category-indicator__count">{visible.length} products</span>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="fp-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {visible.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {visible.length === 0 && (
          <div className="fp-empty">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}