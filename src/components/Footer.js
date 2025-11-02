// components/Footer.js - Bottom links and information
import React, { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail("");
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-grid">
          {/* Newsletter Section */}
          <div className="footer-column">
            <h4 className="footer-heading">BE THE FIRST TO KNOW</h4>
            <p className="footer-text">Sign up for updates from mettā muse.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your e-mail..."
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit" className="newsletter-btn">
                SUBSCRIBE
              </button>
            </form>
          </div>

          {/* Contact Section */}
          <div className="footer-column">
            <h4 className="footer-heading">CONTACT US</h4>
            <div className="footer-text-group">
              <p className="footer-text">+44 221 133 5360</p>
              <p className="footer-text">customercare@mettamuse.com</p>
            </div>
            <h4 className="footer-heading footer-heading-spacing">CURRENCY</h4>
            <div className="currency-selector">
              <span className="currency-flag">🇺🇸</span>
              <span className="footer-text">USD</span>
            </div>
            <p className="footer-note">
              Transactions will be completed in Euros and a currency reference
              is available on hover.
            </p>
          </div>

          {/* mettā muse Links */}
          <div className="footer-column">
            <h4 className="footer-heading">mettā muse</h4>
            <nav className="footer-nav">
              <a href="#about" className="footer-link">
                About Us
              </a>
              <a href="#stories" className="footer-link">
                Stories
              </a>
              <a href="#artisans" className="footer-link">
                Artisans
              </a>
              <a href="#boutiques" className="footer-link">
                Boutiques
              </a>
              <a href="#contact" className="footer-link">
                Contact Us
              </a>
              <a href="#eu-compliances" className="footer-link">
                EU Compliances Docs
              </a>
            </nav>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">QUICK LINKS</h4>
            <nav className="footer-nav">
              <a href="#orders" className="footer-link">
                Orders & Shipping
              </a>
              <a href="#join-seller" className="footer-link">
                Join/Login as a Seller
              </a>
              <a href="#payment" className="footer-link">
                Payment & Pricing
              </a>
              <a href="#returns" className="footer-link">
                Return & Refunds
              </a>
              <a href="#faqs" className="footer-link">
                FAQs
              </a>
              <a href="#privacy" className="footer-link">
                Privacy Policy
              </a>
              <a href="#terms" className="footer-link">
                Terms & Conditions
              </a>
            </nav>
          </div>

          {/* Follow Us Section */}
          <div className="footer-column">
            <h4 className="footer-heading">FOLLOW US</h4>
            <div className="social-icons">
              <a
                href="#instagram"
                className="social-icon"
                aria-label="Instagram"
              >
                <div className="social-icon-circle">📷</div>
              </a>
              <a href="#linkedin" className="social-icon" aria-label="LinkedIn">
                <div className="social-icon-circle">💼</div>
              </a>
            </div>
            <h4 className="footer-heading footer-heading-spacing">
              mettā muse ACCEPTS
            </h4>
            <div className="payment-methods">
              <div className="payment-icon">💳</div>
              <div className="payment-icon">💳</div>
              <div className="payment-icon">💳</div>
              <div className="payment-icon">💳</div>
              <div className="payment-icon">💳</div>
              <div className="payment-icon">💳</div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            Copyright © 2023 mettamuse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
