import React from 'react';
import { useWishlist } from "./context/WishlistContext";
import ProductCard from "../components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useWishlist();

  console.log("Current Wishlist Items:", wishlist);

  return (
    <div className="buy-page" style={{ padding: '20px' }}>
      <h1>My Wishlist</h1>
      
      {wishlist.length === 0 ? (
        <div className="empty-message">
          <p>Your wishlist is empty. Start liking some products!</p>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;