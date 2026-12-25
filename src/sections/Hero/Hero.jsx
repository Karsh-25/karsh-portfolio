import React from "react";
import SpiderBackground from "../../components/Background";
import { BRAND } from "../../config/siteConfig";
import "./Hero.css";

export default function Hero({ darkMode }) {
  return (
    <header id="top" className="hero">
      <div className="unicorn-wrap">
        <SpiderBackground darkMode={darkMode} />
      </div>

      <div className="hero-overlay">
        <h1 key={darkMode ? "title-dark" : "title-light"} className="hero-title glass-text">
          {BRAND.name}
        </h1>
        <p className="hero-sub">{BRAND.tagline}</p>
      </div>

      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </header>
  );
}
