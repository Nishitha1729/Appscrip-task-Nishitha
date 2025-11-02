// App.js - Main component assembling everything
import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState({
    category: [],
    priceRange: "all",
    customizable: false,
  });
  const [sortBy, setSortBy] = useState("recommended");
  const [wishlist, setWishlist] = useState([]);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Filter products based on selected filters
  const filterProducts = () => {
    let filtered = [...products];

    // Category filter
    if (selectedFilters.category.length > 0) {
      filtered = filtered.filter((p) =>
        selectedFilters.category.includes(p.category)
      );
    }

    // Price range filter
    if (selectedFilters.priceRange !== "all") {
      const ranges = {
        under50: [0, 50],
        "50to100": [50, 100],
        "100to200": [100, 200],
        over200: [200, Infinity],
      };
      const [min, max] = ranges[selectedFilters.priceRange];
      filtered = filtered.filter((p) => p.price >= min && p.price < max);
    }

    // Sort products
    if (sortBy === "priceLow") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      filtered.reverse();
    }

    return filtered;
  };

  const filteredProducts = filterProducts();
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="app">
      {/* SEO Meta Tags */}
      <title>Product Listing Page | Shop Our Collection</title>

      <Header />

      <Hero />

      <main className="main-content">
        <div className="container">
          {/* Controls Bar */}
          <div className="controls-bar">
            <div className="controls-left">
              <span className="items-count">
                {filteredProducts.length} ITEMS
              </span>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="toggle-filters-btn"
              >
                <span className="chevron">{showFilters ? "◀" : "▶"}</span>
                {showFilters ? "HIDE FILTER" : "SHOW FILTER"}
              </button>
            </div>
            <div className="controls-right">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="recommended">RECOMMENDED</option>
                <option value="newest">NEWEST FIRST</option>
                <option value="popular">POPULAR</option>
                <option value="priceHigh">PRICE: HIGH TO LOW</option>
                <option value="priceLow">PRICE: LOW TO HIGH</option>
              </select>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="content-wrapper">
            {showFilters && (
              <Filters
                categories={categories}
                selectedFilters={selectedFilters}
                setSelectedFilters={setSelectedFilters}
              />
            )}

            <ProductGrid
              products={filteredProducts}
              loading={loading}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
