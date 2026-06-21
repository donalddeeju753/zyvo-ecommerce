// src/components/Navbar/Navbar.js
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineSearch,
  HiOutlineHeart,
  HiOutlineShoppingBag,
  HiOutlineUser,
  HiOutlineMenu,
  HiOutlineX,
  HiChevronDown,
} from "react-icons/hi";
import Logo from "../Logo/Logo";
import categories from "../../data/categories";
import useScrollProgress from "../../hooks/useScrollProgress";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#products" },
  { label: "Flash Sale", href: "#flash-sale" },
  { label: "Brands", href: "#brands" },
  { label: "Contact", href: "#newsletter" },
];

export default function Navbar({ cartCount = 3, wishlistCount = 5, showNavbar = false }) {
  const { scrolled } = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger navbar entrance after splash
  useEffect(() => {
    if (showNavbar) {
      setTimeout(() => setIsVisible(true), 400);
    }
  }, [showNavbar]);

  // Navbar entrance animation
  const navbarVariants = {
    hidden: { 
      y: -100, 
      opacity: 0 
    },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1],
        when: "beforeChildren",
        staggerChildren: 0.06
      }
    }
  };

  // Link animations
  const linkVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.04,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    hover: {
      y: -2,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  // Icon animations
  const iconVariants = {
    hidden: { opacity: 0, scale: 0.7, rotate: -10 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        delay: 0.2 + i * 0.05,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    hover: {
      scale: 1.1,
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  // Logo animation - transitions from splash
  const logoVariants = {
    hidden: { opacity: 0, x: -30, scale: 0.8 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  // Search bar animation
  const searchVariants = {
    hidden: { opacity: 0, scale: 0.9, x: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        delay: 0.1,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    focus: {
      scale: 1.02,
      boxShadow: "0 0 0 4px rgba(0, 151, 157, 0.1)",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  // Hamburger animation
  const hamburgerVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -90 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        delay: 0.3,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    hover: {
      scale: 1.05,
      rotate: [0, -10, 10, 0],
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      variants={navbarVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
    >
      <div className="container navbar__inner">
        {/* Logo */}
        <motion.a
          href="#home"
          className="navbar__logo-link"
          aria-label="ZYVO home"
          variants={logoVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          whileHover="hover"
        >
          <Logo size="md" showWordmark={false} />
        </motion.a>

        {/* Navigation Links */}
        <nav className="navbar__links" aria-label="Primary navigation">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="navbar__link"
              custom={i}
              variants={linkVariants}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              whileHover="hover"
            >
              {link.label}
            </motion.a>
          ))}

          <div className="navbar__categories">
            <motion.button
              className="navbar__link navbar__categories-btn"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
              variants={linkVariants}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              custom={navLinks.length}
              whileHover="hover"
            >
              Categories <HiChevronDown className={`chev ${catOpen ? "chev--open" : ""}`} />
            </motion.button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  className="navbar__dropdown glass"
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {categories.map((cat) => (
                    <motion.a
                      key={cat.id}
                      href="#categories"
                      className="navbar__dropdown-item"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: categories.indexOf(cat) * 0.02 }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `${cat.color}15`;
                        e.currentTarget.style.color = cat.color;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = "var(--text-primary)";
                      }}
                    >
                      <span
                        className="dot"
                        style={{
                          background: cat.color,
                          boxShadow: `0 0 12px ${cat.color}40`,
                        }}
                      />
                      <span>{cat.name}</span>
                      <span style={{ marginLeft: "auto", fontSize: "11px", color: "var(--text-muted)" }}>
                        {cat.count}
                      </span>
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Search Bar */}
        <motion.div
          className="navbar__search"
          variants={searchVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          whileFocus="focus"
        >
          <HiOutlineSearch className="navbar__search-icon" />
          <input type="text" placeholder="Search for products..." aria-label="Search products" />
        </motion.div>

        {/* Action Icons */}
        <div className="navbar__actions">
          <motion.button
            className="navbar__icon-btn"
            aria-label="Wishlist"
            custom={0}
            variants={iconVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            whileHover="hover"
          >
            <HiOutlineHeart size={21} />
            {wishlistCount > 0 && (
              <motion.span
                className="badge badge--orange"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 15 }}
              >
                {wishlistCount}
              </motion.span>
            )}
          </motion.button>

          <motion.button
            className="navbar__icon-btn"
            aria-label="Cart"
            custom={1}
            variants={iconVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            whileHover="hover"
          >
            <HiOutlineShoppingBag size={21} />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                className="badge badge--teal"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <motion.button
            className="navbar__icon-btn navbar__icon-btn--user"
            aria-label="Account"
            custom={2}
            variants={iconVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            whileHover="hover"
          >
            <HiOutlineUser size={21} />
          </motion.button>

          <motion.button
            className="navbar__hamburger"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            variants={hamburgerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            whileHover="hover"
          >
            {menuOpen ? <HiOutlineX size={24} /> : <HiOutlineMenu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && isVisible && (
          <motion.div
            className="navbar__mobile glass"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="navbar__search navbar__search--mobile">
              <HiOutlineSearch className="navbar__search-icon" />
              <input type="text" placeholder="Search for products..." aria-label="Search products" />
            </div>
            {navLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="navbar__mobile-link"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
                whileHover={{ x: 5, transition: { duration: 0.2 } }}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}