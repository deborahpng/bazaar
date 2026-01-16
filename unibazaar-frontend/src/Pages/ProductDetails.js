import React, { useState, useEffect } from "react"; 
import { useParams, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaArrowLeft, FaWhatsapp, FaShoppingBag } from "react-icons/fa";
import { useWishlist } from "./context/WishlistContext";
import { supabase } from "../supabaseClient"; 
import "./ProductDetails.css";

const ProductDetails = ({ products }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useWishlist();
  const [orderSent, setOrderSent] = useState(false);

  const product = products.find((p) => p.id.toString() === id);

  useEffect(() => {
    const updateViews = async () => {
      if (product) {
        const currentViews = product.views || 0;
        
        const { error } = await supabase
          .from("products")
          .update({ views: currentViews + 1 })
          .eq("id", product.id);

        if (error) {
          console.error("Error updating views:", error.message);
        } else {
          console.log("View count updated successfully!");
        }
      }
    };

    updateViews();
  }, [id, product]); 
  if (!product) return (
    <div className="error-container">
      <p className="error-msg">Product not found</p>
      <button onClick={() => navigate("/")}>Go Home</button>
    </div>
  );

  const isWishlisted = wishlist.some((p) => p.id === product.id);
  
  const sellerPhone = product.whatsapp || "2348000000000"; 
  const whatsappLink = `https://wa.me/${sellerPhone}?text=Hi,%20I%20found%20your%20item%20"${encodeURIComponent(product.name)}"%20on%20UniBazaar.%20Is%20it%20still%20available?`;

  const handleOrderNow = () => {
    setOrderSent(true);
  };

  return (
    <div className="product-details-page">
      <div className="details-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div className="main-content">
          <div className="image-section">
            <img src={product.image} alt={product.name} />
            <span className="wishlist-float" onClick={() => toggleWishlist(product)}>
              {isWishlisted ? <FaHeart className="active" /> : <FaRegHeart />}
            </span>
          </div>

          <div className="info-section">
            <div className="title-area">
              <span className="category-badge">{product.category}</span>
              <h1>{product.name}</h1>
              <p className="price">₦{Number(product.price).toLocaleString()}</p>
              <p className="view-count">🔥 {product.views || 0} views</p>
            </div>

            <div className="description-area">
              <h3>Description</h3>
              <p>{product.description || "No description provided."}</p>
            </div>

            <div className="action-area">
              {!orderSent ? (
                <button className="order-btn" onClick={handleOrderNow}>
                  <FaShoppingBag /> Order Now
                </button>
              ) : (
                <div className="order-success-msg">
                  🎉 Order request sent!
                </div>
              )}

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-link">
                <button className="whatsapp-btn">
                  <FaWhatsapp /> Chat with Seller
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;