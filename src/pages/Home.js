// src/pages/Home.js
import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import OfferBanner from "../components/OfferBanner/OfferBanner";
import Categories from "../components/Categories/Categories";
import FlashSale from "../components/FlashSale/FlashSale";
import FeaturedProducts from "../components/FeaturedProducts/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import TopBrands from "../components/TopBrands/TopBrands";
import Testimonials from "../components/Testimonials/Testimonials";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";
import BackToTop from "../components/common/BackToTop";

export default function Home({ showNavbar = false }) {
  const [cartCount, setCartCount] = useState(3);
  const [wishlistCount] = useState(5);

  const handleAddToCart = () => setCartCount((c) => c + 1);
  const handleQuickView = (product) => {
    console.log("Quick view:", product.title);
  };

  return (
    <>
      <Navbar cartCount={cartCount} wishlistCount={wishlistCount} showNavbar={showNavbar} />
      <Hero />
      <OfferBanner />
      <Categories />
      <FlashSale />
      <FeaturedProducts onAddToCart={handleAddToCart} onQuickView={handleQuickView} />
      <WhyChooseUs />
      <TopBrands />
      <Testimonials />
      <Newsletter />
      <Footer />
      <BackToTop />
    </>
  );
}