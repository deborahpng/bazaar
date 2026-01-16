import React from "react";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css";
import { FaChevronDown } from "react-icons/fa";

function HeroSection({ user }) {
  const navigate = useNavigate();

  const handleStartShopping = () => {
    if (user) {
      navigate("/buy");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="hero-section">
      <div className="slides">
      </div>

      <div className="hero-slide"></div>

      <div className="hero-content">
        <h1>Buy & Sell on Campus</h1>
        <h2>Save Money • Shop Smart</h2>
      </div>

      <div className="hero-text">
        <button onClick={handleStartShopping}>Start Shopping</button>
        
        <div className="middle-marquee">
          <div className="marquee-inner">
            <span>Latest Deals • New Items • Affordable Prices • Latest Deals • New Items • Affordable Prices</span>
            <span>Latest Deals • New Items • Affordable Prices • Latest Deals • New Items • Affordable Prices</span>
          </div>
        </div>
      </div>
      

      <div className="scroll-indicator" onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })}>
        <p>Explore Marketplace</p>
        <FaChevronDown className="bounce" />
      </div>
    </div>
  );
}

export default HeroSection;