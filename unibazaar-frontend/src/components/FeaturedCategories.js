import React from "react";
import { useNavigate } from "react-router-dom"; 
import "./FeaturedCategories.css";

const categories = [
  { name: "Clothing", img: "/images/categories-cloth.jpg" },
  { name: "Shoes", img: "/images/categories-shoe.jpg" },
  { name: "Beauty&Skincare", img: "/images/categories-skin.jpg" },
  { name: "Bags&Wallets", img: "/images/categories-bag.jpg" },
  { name: "Jewellery", img: "/images/categories-jewel.jpg" },
  { name: "Books", img: "/images/categories-book.jpg" },
  { name: "Electronics", img: "/images/categories-electron.jpg" },
   { name: "Others", img: "/images/categories-others.jpg" },
  
  
];

export default function FeaturedCategories() {
  const navigate = useNavigate(); 

  const handleCategoryClick = (categoryName) => {
    navigate("/buy", { state: { incomingSearch: categoryName.trim() } });
  };

  return (
    <section className="categories-section">
      <h2>Featured Categories</h2>
      <div className="categories-grid">
        {categories.map((cat) => (
          <div
            className="category-card"
            key={cat.name}
            onClick={() => handleCategoryClick(cat.name)} 
            style={{ cursor: "pointer" }} 
          >
            <p>{cat.name}</p>
            <img src={cat.img} alt={cat.name} />
          </div>
        ))}
      </div>
    </section>
  );
}
