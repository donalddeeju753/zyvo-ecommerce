// src/App.js
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScrollProgress from "./components/common/ScrollProgress";
import Logo from "./components/Logo/Logo";
import "./App.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    // Show splash screen for 3 seconds, then transition
    const timer = setTimeout(() => {
      setShowSplash(false);
      setShowNavbar(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      {/* Splash Screen - Big Logo with White Background */}
      {showSplash && (
        <div className="splash-screen">
          {/* Soft Gradient Background */}
          <div className="splash-screen__bg">
            <div className="splash-screen__glow splash-screen__glow--1" />
            <div className="splash-screen__glow splash-screen__glow--2" />
            <div className="splash-screen__glow splash-screen__glow--3" />
          </div>
          <div className="splash-screen__content">
            <div className="splash-screen__logo-wrapper">
              <Logo size="lg" showWordmark={true} dark={true} />
            </div>
            <div className="splash-screen__tagline">Premium Shopping Experience</div>
            <div className="splash-screen__loader">
              <span className="splash-screen__loader-bar" />
            </div>
          </div>
        </div>
      )}

      {/* Main App - Hidden during splash */}
      <div className={`app-content ${showSplash ? 'app-content--hidden' : 'app-content--visible'}`}>
        <ScrollProgress />
        <Routes>
          <Route path="/" element={<Home showNavbar={showNavbar} />} />
          <Route path="*" element={<Home showNavbar={showNavbar} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;