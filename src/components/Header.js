// components/Header.js - Navigation and search
import React, { useState } from "react";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <div className="header-left">
            <div className="logo">
              <div className="logo-icon"></div>
              <span className="logo-text">LOGO</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              <a href="#shop" className="nav-link active">
                SHOP
              </a>
              <a href="#skills" className="nav-link">
                SKILLS
              </a>
              <a href="#stories" className="nav-link">
                STORIES
              </a>
              <a href="#about" className="nav-link">
                ABOUT
              </a>
              <a href="#contact" className="nav-link">
                CONTACT US
              </a>
            </nav>
          </div>

          {/* Icons */}
          <div className="header-right">
            <button className="icon-btn" aria-label="Search">
              <Search className="icon" />
            </button>
            <button className="icon-btn" aria-label="Wishlist">
              <Heart className="icon" />
            </button>
            <button className="icon-btn" aria-label="Shopping Bag">
              <ShoppingBag className="icon" />
            </button>
            <button className="icon-btn" aria-label="User Account">
              <User className="icon" />
            </button>
            <button
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="icon" />
              ) : (
                <Menu className="icon" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="mobile-nav">
            <a href="#shop" className="mobile-nav-link">
              SHOP
            </a>
            <a href="#skills" className="mobile-nav-link">
              SKILLS
            </a>
            <a href="#stories" className="mobile-nav-link">
              STORIES
            </a>
            <a href="#about" className="mobile-nav-link">
              ABOUT
            </a>
            <a href="#contact" className="mobile-nav-link">
              CONTACT US
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
