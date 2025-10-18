import React from 'react';
import './SmartphoneDeals.css';

import S22ultra from '../assets/s22ultra.png';
import M13 from '../assets/m13.png';
import M33 from '../assets/m33.png';
import M53 from '../assets/m53.png';
import S22ultra2 from '../assets/s22ultra2.png';

const phones = [
  {
    name: 'Galaxy S22 Ultra',
    original: 32999,
    discounted: 29999,
    save: 3000,
    discount: '56%',
    image: S22ultra,
  },
  {
    name: 'Galaxy M13 (4GB | 64GB)',
    original: 13999,
    discounted: 9499,
    save: 4500,
    discount: '56%',
    image: M13,
  },
  {
    name: 'Galaxy M33 (4GB | 64GB)',
    original: 18999,
    discounted: 12999,
    save: 6000,
    discount: '56%',
    image: M33,
  },
  {
    name: 'Galaxy M53 (4GB | 64GB)',
    original: 31999,
    discounted: 19999,
    save: 12000,
    discount: '56%',
    image: M53,
  },
  {
    name: 'Galaxy S22 Ultra',
    original: 87999,
    discounted: 69999,
    save: 18000,
    discount: '56%',
    image: S22ultra2,
  },
];

const SmartphoneDeals = () => {
  return (
    <div className="deals-container">
      <div className="section-header d-flex justify-content-between align-items-center mb-3">
        <h3 className="section-title">
          Grab the best deal on <span className="highlighted-word">Smartphones</span>
        </h3>

    

        <a href="#" className="view-all-link d-flex align-items-center">
          View All <i className="bi bi-chevron-right ms-1"></i>
        </a>
      </div>

      <div className="deals-grid">
        {phones.map((phone, index) => (
          <div className="deal-card" key={index}>
            <img src={phone.image} alt={phone.name} className="phone-img" />
            <h5 className="phone-name">{phone.name}</h5>

            <div className="price-info">
              <span className="original-price">₹{phone.original}</span>
              <span className="discounted-price">₹{phone.discounted}</span>
            </div>

            <div className="discount-info">
              <span className="discount-tag">{phone.discount} OFF</span>
              <span className="save-amount">Save ₹{phone.save}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SmartphoneDeals;