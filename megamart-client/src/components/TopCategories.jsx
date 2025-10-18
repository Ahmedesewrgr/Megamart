import React from 'react';
import './TopCategories.css';

import mobile from '../assets/mobile.png';
import cosmetics from '../assets/cosmetics.png';
import electronics from '../assets/electronics.png';
import furniture from '../assets/furniture.png';
import watches from '../assets/watches.png';
import decor from '../assets/decor.png';
import accessories from '../assets/accessories.png';

const categories = [
  { name: 'Mobile', image: mobile },
  { name: 'Cosmetics', image: cosmetics },
  { name: 'Electronics', image: electronics },
  { name: 'Furniture', image: furniture },
  { name: 'Watches', image: watches },
  { name: 'Decor', image: decor },
  { name: 'Accessories', image: accessories },
];

const TopCategories = () => {
  return (
    <div className="categories-container">
      <div className="categories-header ">
        <h3 className="categories-title">
  Shop From <span className="highlighted-word">Top Categories</span>
</h3>
        <a href="#" className="view-all-link d-flex align-items-center">
          View All <i className="bi bi-chevron-right ms-1"></i>
        </a>
      </div>

      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div className="category-item" key={index}>
            <div className="category-icon">
              <img src={cat.image} alt={cat.name} />
            </div>
            <span className="category-label">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopCategories;