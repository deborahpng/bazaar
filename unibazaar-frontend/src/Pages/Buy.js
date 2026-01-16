import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaStoreAlt, FaFilter, FaCoins } from "react-icons/fa"; 
import ProductCard from "../components/ProductCard";
import "./Buy.css";

const Buy = ({ products }) => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("latest");

  const categories = ["All", "Electronics", "Clothing", "Beauty&Skincare", "Jewellery", "Bags&Wallets", "Shoes", "Others"];

  const highestPriceInInventory = products.length > 0 
    ? Math.max(...products.map(p => Number(p.price))) 
    : 100000;

  const [maxPrice, setMaxPrice] = useState(highestPriceInInventory);

  useEffect(() => {
    setMaxPrice(highestPriceInInventory);
  }, [highestPriceInInventory]);


  useEffect(() => {
    const incoming = location.state?.incomingSearch;
    
    if (incoming) {
    
      const isCategory = categories.some(cat => cat.toLowerCase() === incoming.toLowerCase());

      if (isCategory) {
       
        const matchedCat = categories.find(cat => cat.toLowerCase() === incoming.toLowerCase());
        setSelectedCategory(matchedCat);
        setSearchTerm(""); 
      } else {
        
        setSearchTerm(incoming);
        setSelectedCategory("All");
      }
      
     
      window.history.replaceState({}, document.title);
    }
  }, [location, categories]);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
   
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = Number(product.price) <= maxPrice; 
      
      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "low") return a.price - b.price;
      if (sortBy === "high") return b.price - a.price;
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <div className="buy-page">
      <div className="buy-container">
        
        <div className="filter-bar">
          <div className="category-scroll">
            {categories.map((cat) => (
              <button 
                key={cat}
                className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSearchTerm("");
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="filter-controls">
            <div className="price-filter">
              <label><FaCoins /> Max: ₦{maxPrice.toLocaleString()}</label>
              <input 
                type="range" 
                min="0" 
                max={highestPriceInInventory} 
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>

            <div className="sort-wrapper">
              <FaFilter className="filter-icon" />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="latest">Latest</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="buy-header">
          <h1>
            {searchTerm 
              ? `Results for "${searchTerm}"` 
              : selectedCategory === "All" 
                ? "All Products" 
                : `${selectedCategory} Items`}
          </h1>
          {maxPrice < highestPriceInInventory && (
            <span className="price-tag-hint">Under ₦{maxPrice.toLocaleString()}</span>
          )}
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="no-results">
              <p>No products found matching your filters.</p>
              <button 
                onClick={() => {
                  setSelectedCategory("All"); 
                  setSearchTerm(""); 
                  setMaxPrice(highestPriceInInventory);
                }} 
                className="clear-btn"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Buy;