// src/components/TopBrands/TopBrands.js
import { motion } from "framer-motion";
import brands from "../../data/brands";
import "./TopBrands.css";

export default function TopBrands() {
  // Split brands into two rows
  const row1Brands = brands.slice(0, 9);
  const row2Brands = brands.slice(9);

  return (
    <section className="section top-brands" id="brands">
      {/* Background decorative elements */}
      <div className="top-brands__bg">
        <div className="top-brands__glow top-brands__glow--1" />
        <div className="top-brands__glow top-brands__glow--2" />
      </div>

      <div className="container">
        <div className="section-head">
          <div>
            <motion.span 
              className="section-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Trusted Partners
            </motion.span>
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Premium <span className="text-gradient">Brands</span>
            </motion.h2>
            <motion.p 
              className="section-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Curated selection of the world's most prestigious brands
            </motion.p>
          </div>
          <motion.span 
            className="brands-count"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {brands.length}+ Brands
          </motion.span>
        </div>

        {/* Row 1 - Technology */}
        <div className="brands-row">
          {row1Brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              className="brand-card"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ 
                duration: 0.5,
                delay: index * 0.04,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              <div className="brand-card__glow" />
              <div className="brand-card__logo-wrap">
                <motion.img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="brand-card__logo"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6,
                    delay: index * 0.04 + 0.15,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <motion.h3 
                className="brand-card__name"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 + 0.25 }}
              >
                {brand.name}
              </motion.h3>
              <motion.span 
                className="brand-card__category"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 + 0.35 }}
              >
                {brand.category}
              </motion.span>
              <div className="brand-card__border" />
            </motion.div>
          ))}
        </div>

        {/* Row 2 - Fashion */}
        <div className="brands-row">
          {row2Brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              className="brand-card"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ 
                duration: 0.5,
                delay: index * 0.04 + 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              <div className="brand-card__glow" />
              <div className="brand-card__logo-wrap">
                <motion.img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="brand-card__logo"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.6, rotate: 10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6,
                    delay: index * 0.04 + 0.25,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <motion.h3 
                className="brand-card__name"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 + 0.35 }}
              >
                {brand.name}
              </motion.h3>
              <motion.span 
                className="brand-card__category"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 + 0.45 }}
              >
                {brand.category}
              </motion.span>
              <div className="brand-card__border" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}