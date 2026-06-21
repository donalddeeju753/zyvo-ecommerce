// src/components/FeaturedProducts/ProductCard.js
import { useState } from "react";
import { motion } from "framer-motion";
import { HiStar } from "react-icons/hi2";
import { HiOutlineHeart, HiHeart, HiOutlineEye, HiOutlineShoppingCart } from "react-icons/hi";
import { formatPrice } from "../../utils/format";
import "./ProductCard.css";

export default function ProductCard({ product, index = 0, onAddToCart, onQuickView }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className="product-card__media">
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
        <button
          className={`product-card__wish ${wishlisted ? "is-active" : ""}`}
          aria-label="Toggle wishlist"
          onClick={() => setWishlisted((v) => !v)}
        >
          {wishlisted ? <HiHeart /> : <HiOutlineHeart />}
        </button>

        <img src={product.image} alt={product.title} loading="lazy" />

        <div className="product-card__overlay">
          <motion.button
            className="product-card__overlay-btn"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => onQuickView && onQuickView(product)}
          >
            <HiOutlineEye /> Quick View
          </motion.button>
        </div>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <h3 className="product-card__title">{product.title}</h3>

        <div className="product-card__rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <HiStar
              key={i}
              className={i < Math.round(product.rating) ? "star-filled" : "star-empty"}
            />
          ))}
          <span className="product-card__reviews">({product.reviews})</span>
        </div>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="product-card__old-price">{formatPrice(product.oldPrice)}</span>
          )}
          {product.discount && <span className="product-card__discount">-{product.discount}%</span>}
        </div>

        <button className="btn btn-primary product-card__cart-btn" onClick={() => onAddToCart && onAddToCart(product)}>
          <HiOutlineShoppingCart /> Add to Cart
        </button>
      </div>
    </motion.article>
  );
}