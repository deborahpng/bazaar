import { FaHeart, FaUser, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import logo from "../assets/logo.png";
import "./Navbar.css";
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from "../Pages/context/WishlistContext";



export default function Navbar({ user }) {
  const [isMobile, setIsMobile] = useState(false);
  const [query, setQuery] = useState("");
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const isLoggedIn = !!user;

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate('/buy', { state: { incomingSearch: query } });
      setQuery("");
    }
  };

  const handleProtectedClick = (e, path) => {
    e.preventDefault();
    if (!isLoggedIn) {
      alert("Please login to access this feature!");
      navigate('/login'); 
    } else {
      navigate(path);
      setIsMobile(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
          <img src={logo} alt="logo" />
          <span>Uni Bazaar</span>
        </Link>
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="I'm looking for..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="nav-right">
        <div className={isMobile ? "nav-links-mobile" : "nav-right-links"} onClick={() => setIsMobile(false)}>
          <Link to="/">Home</Link>
          <Link to="/buy">Buy Now</Link>
          <Link to="/sell" onClick={(e) => handleProtectedClick(e, '/sell')}>Sell Now</Link>
        </div>

        <div className="nav-icons">
          <Link to="/wishlist" className="nav-icon">
            <FaHeart />
            {wishlist && wishlist.length > 0 && (
              <span className="wishlist-badge">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link to={isLoggedIn ? "/profile" : "/login"} className="nav-icon user-nav-link">
            <div className="user-icon-wrapper">
              <FaUser />
              {isLoggedIn && <span className="status-dot"></span>}
            </div>
          </Link>
        </div>

        <button className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
          {isMobile ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
}