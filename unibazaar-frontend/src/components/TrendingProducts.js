import React from "react";
import { Link, useNavigate} from "react-router-dom"; 
import "./TrendingProducts.css";


const TrendingProducts = ({ trendingProducts }) => {
    const navigate = useNavigate();
  return (
    <section className="trending-section">
      <div className="section-header">
        <h2>Trending Products 🔥</h2>
        
        <p>Most viewed on campus</p>
      </div>

      <div className="product-grid">
        {trendingProducts && trendingProducts.length > 0 ? (
          trendingProducts.map((item) => (
            <div className="product-card" key={item.id}>
              <div className="trending-badge">#1 Popular</div>
              
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              
              <p className="price">₦{Number(item.price).toLocaleString()}</p>
              
              <div className="card-footer">
                <span className="views-text">👁️ {item.views || 0} views</span>
                <Link to={`/product/${item.id}`}>
                  <button className="buy-btn">View Details</button>
                </Link>
           
              </div>
           
            </div>
            
          ))
        ) : (
          <p className="loading-text">Finding what's hot...</p>
        )}
      </div>
      <div className="see-all">
      <button className="see-all-btn" onClick={() => navigate("/buy")}>
          See All →
        </button>
        </div>
    </section>
  );
};

export default TrendingProducts;