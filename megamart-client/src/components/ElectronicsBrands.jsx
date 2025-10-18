import React from 'react';
import './ElectronicsBrands.css';

import iphone from '../assets/iphone.png';
import realme from '../assets/realme.png';
import xiaomi from '../assets/xiaomi.png';

import appleLogo from '../assets/apple-logo.png';
import realmeLogo from '../assets/realme-logo.png';
import xiaomiLogo from '../assets/xiaomi-logo.png';

const brands = [
  {
    name: 'IPHONE',
    image: iphone,
    logo: appleLogo,
    discount: 'UP TO 80% OFF',
    bgColor: '#1c1c1c',
    textColor: '#ffffff',
    accentColor: '#ffc107',
    haloColor: '#000000', 
  },
  {
    name: 'REALME',
    image: realme,
    logo: realmeLogo,
    discount: 'UP TO 80% OFF',
    bgColor: '#dbe5ff',
    textColor: '#222222',
    accentColor: '#007bff',
    haloColor: '#a3b4e0', 
  },
  {
    name: 'XIAOMI',
    image: xiaomi,
    logo: xiaomiLogo,
    discount: 'UP TO 80% OFF',
    bgColor: '#fff3e0',
    textColor: '#222222',
    accentColor: '#ff5722',
    haloColor: '#e6c8a0', 
  },
];

const ElectronicsBrands = () => {
  return (
    <div className="electronics-container">
      <div className="electronics-header">
        <h3 className="electronics-title">
          Top <span className="highlighted-word">Electronics Brands</span>
        </h3>
        <a href="#" className="view-all-link">
          View All <i className="bi bi-chevron-right ms-1"></i>
        </a>
      </div>

  <div className="brands-grid">
  {brands.map((brand, index) => (
    <div
      className="brand-card"
      key={index}
      style={{ backgroundColor: brand.bgColor, color: brand.textColor }}
    >
     <div className="brand-info">
  <h4 className="brand-name" style={{ color: brand.textColor ,
    textShadow: `0 0 8px ${brand.haloColor}`,
    backgroundColor: brand.haloColor,
 }}>{brand.name}</h4>
  <img src={brand.logo} alt={`${brand.name} logo`} className="brand-logo" />
  <span className="brand-discount" style={{ color: brand.accentColor }}>
    {brand.discount}
  </span>
</div>

      <img src={brand.image} alt={brand.name} className="brand-image" />
    </div>
  ))}
</div>
    </div>
  );
};

export default ElectronicsBrands;