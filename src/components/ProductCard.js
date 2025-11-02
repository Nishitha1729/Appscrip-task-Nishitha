// components/ProductCard.js - Individual product display
import React from "react";
import { Heart } from "lucide-react";

const ProductCard = ({ product, isWishlisted, toggleWishlist }) => {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={`${product.title} - Product image`}
          className="product-image"
          loading="lazy"
        />
        <button
          onClick={() => toggleWishlist(product.id)}
          className="wishlist-btn"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`heart-icon ${isWishlisted ? "filled" : ""}`} />
        </button>
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>

        <div className="product-price-section">
          <p className="product-signin-text">
            <a href="#signin" className="signin-link">
              Sign in
            </a>{" "}
            or{" "}
            <a href="#create-account" className="signin-link">
              Create an account
            </a>{" "}
            to see pricing
          </p>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
