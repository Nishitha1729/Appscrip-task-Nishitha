// components/ProductGrid.js - Grid container for product cards
import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products, loading, wishlist, toggleWishlist }) => {
  if (loading) {
    return (
      <div className="product-grid-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading products...</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-grid-container">
        <div className="no-products">
          <p className="no-products-text">
            No products found. Try adjusting your filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-grid-container">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isWishlisted={wishlist.includes(product.id)}
            toggleWishlist={toggleWishlist}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
