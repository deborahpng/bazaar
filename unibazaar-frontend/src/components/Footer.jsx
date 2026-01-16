import React from "react";
import { Link } from "react-router-dom"; 
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2>UniBazaar</h2>
        <p>Buy and sell on campus — smart, fast, secure.</p>
      </div>

      <div className="footer-links">
        <div>
          <h4>Marketplace</h4>
          <Link to="/buy">Buy Items</Link>
          <Link to="/sell">Sell Items</Link>
          <Link to="/">Featured Categories</Link>
        </div>
        
    

        <div>
          <h4>Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>

      <p className="footer-bottom">
        © {new Date().getFullYear()} UniBazaar. All rights reserved.
      </p>
    </footer>
  );
}