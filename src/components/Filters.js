// components/Filters.js - Sidebar with checkboxes/sliders
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const Filters = ({ categories, selectedFilters, setSelectedFilters }) => {
  const [expandedSections, setExpandedSections] = useState({
    customizable: true,
    category: true,
    price: true,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCategoryChange = (category) => {
    const isSelected = selectedFilters.category.includes(category);
    if (isSelected) {
      setSelectedFilters((prev) => ({
        ...prev,
        category: prev.category.filter((c) => c !== category),
      }));
    } else {
      setSelectedFilters((prev) => ({
        ...prev,
        category: [...prev.category, category],
      }));
    }
  };

  const handlePriceChange = (range) => {
    setSelectedFilters((prev) => ({
      ...prev,
      priceRange: range,
    }));
  };

  return (
    <aside className="filters-sidebar">
      {/* Customizable Checkbox */}
      <div className="filter-section">
        <label className="customizable-label">
          <input
            type="checkbox"
            className="filter-checkbox"
            checked={selectedFilters.customizable}
            onChange={(e) =>
              setSelectedFilters((prev) => ({
                ...prev,
                customizable: e.target.checked,
              }))
            }
          />
          <span className="filter-label-text">CUSTOMIZABLE</span>
        </label>
      </div>

      <div className="filter-divider"></div>

      {/* Category Filter */}
      <div className="filter-section">
        <button
          className="filter-header"
          onClick={() => toggleSection("category")}
        >
          <h3 className="filter-title">CATEGORY</h3>
          {expandedSections.category ? (
            <ChevronUp className="chevron-icon" />
          ) : (
            <ChevronDown className="chevron-icon" />
          )}
        </button>

        {expandedSections.category && (
          <div className="filter-options">
            <label className="filter-option">
              <input
                type="checkbox"
                className="filter-checkbox"
                checked={selectedFilters.category.length === 0}
                onChange={() =>
                  setSelectedFilters((prev) => ({
                    ...prev,
                    category: [],
                  }))
                }
              />
              <span className="filter-option-text">All</span>
            </label>

            {categories.map((category) => (
              <label key={category} className="filter-option">
                <input
                  type="checkbox"
                  className="filter-checkbox"
                  checked={selectedFilters.category.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                <span className="filter-option-text capitalize">
                  {category}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="filter-divider"></div>

      {/* Price Range Filter */}
      <div className="filter-section">
        <button
          className="filter-header"
          onClick={() => toggleSection("price")}
        >
          <h3 className="filter-title">PRICE RANGE</h3>
          {expandedSections.price ? (
            <ChevronUp className="chevron-icon" />
          ) : (
            <ChevronDown className="chevron-icon" />
          )}
        </button>

        {expandedSections.price && (
          <div className="filter-options">
            {[
              { label: "All", value: "all" },
              { label: "Under $50", value: "under50" },
              { label: "$50 - $100", value: "50to100" },
              { label: "$100 - $200", value: "100to200" },
              { label: "Over $200", value: "over200" },
            ].map((option) => (
              <label key={option.value} className="filter-option">
                <input
                  type="radio"
                  name="price"
                  className="filter-radio"
                  checked={selectedFilters.priceRange === option.value}
                  onChange={() => handlePriceChange(option.value)}
                />
                <span className="filter-option-text">{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Filters;
