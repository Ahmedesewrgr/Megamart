import React from 'react';
import './DailyEssentials.css';

import essentials from '../assets/essentials.png';
import vegetables from '../assets/vegetables.png';
import fruits from '../assets/fruits.png';
import strawberry from '../assets/strawberry.png';
import mango from '../assets/mango.png';
import cherry from '../assets/cherry.png';

const items = [
  {
    name: 'Daily Essentials',
    image: essentials,
    discount: 'UP TO 50% OFF',
    bgColor: '#fce4ec',
    textColor: '#222',
    accentColor: '#d81b60',
  haloColor: '#fdfcfcf8',

  },
  {
    name: 'Vegetables',
    image: vegetables,
    discount: 'UP TO 50% OFF',
    bgColor: '#e8f5e9',
    textColor: '#222',
    accentColor: '#388e3c',
    haloColor: '#fdfcfcf8',

  },
  {
    name: 'Fruits',
    image: fruits,
    discount: 'UP TO 50% OFF',
    bgColor: '#fffde7',
    textColor: '#222',
    accentColor: '#fbc02d',
   haloColor: '#fdfcfcf8',

  },
  {
    name: 'Strawberry',
    image: strawberry,
    discount: 'UP TO 50% OFF',
    bgColor: '#fbe9e7',
    textColor: '#222',
    accentColor: '#e53935',
   haloColor: '#fdfcfcf8',

  },
  {
    name: 'Mango',
    image: mango,
    discount: 'UP TO 50% OFF',
    bgColor: '#fff3e0',
    textColor: '#222',
    accentColor: '#ff9800',
   haloColor: '#fdfcfcf8',

  },
  {
    name: 'Cherry',
    image: cherry,
    discount: 'UP TO 50% OFF',
    bgColor: '#ede7f6',
    textColor: '#222',
    accentColor: '#8e24aa',
   haloColor: '#fdfcfcf8',

  },
];

const DailyEssentials = () => {
  return (
    <div className="essentials-container">
      <div className="essentials-header">
        <h3 className="essentials-title">
          Top <span className="highlighted-word">Daily Essentials</span>
        </h3>
        <a href="#" className="view-all-link">
          View All <i className="bi bi-chevron-right ms-1"></i>
        </a>
      </div>

     <div className="essentials-grid">
  {items.map((item, index) => (
    <div key={index} className="essential-wrapper">
      <div className="essential-card">
        <img src={item.image} alt={item.name} className="essential-image" />
      </div>
      <div className="essential-info">
        <h4 className="essential-name">{item.name}</h4>
        <span className="essential-discount">{item.discount}</span>
      </div>
    </div>
  ))}
</div>
    </div>
  );
};

export default DailyEssentials;