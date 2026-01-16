import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useWishlist } from "../Pages/context/WishlistContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { wishlist, toggleWishlist } = useWishlist();
  
  const isWishlisted = wishlist.some((p) => p.id === product.id);

  return (
    <div className="product-card">
      <div className="wishlist-icon" onClick={() => toggleWishlist(product)}>
        {isWishlisted ? <FaHeart /> : <FaRegHeart />}
      </div>

      <Link to={`/product/${product.id}`}className="card-link">
        <div className="image-container">
          <img src={product.image} alt={product.name} />
        </div>
        <h4>{product.name}</h4>
      </Link>

      <p className="proprice">
        ₦{Number(product.price).toLocaleString()}
      </p>
    </div>
  );
};

export default ProductCard;


