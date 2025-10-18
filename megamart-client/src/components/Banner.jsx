import React from 'react';
import './Banner.css';
import Smartwatch from '../assets/Smartwatch.png';

const Banner = () => {
  return (
    <div className="banner-container mt-4">
      <div id="mainBanner" className="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
        <div className="carousel-inner">

        
          <div className="carousel-item active">
            <div className="banner-slide d-flex justify-content-between align-items-center px-5 py-4">
              <div className="text-area text-white">
                <h2 className="fw-bold mb-2">Best Deal Online on smart watches</h2>
                <p className="lead">SMART WEARABLE. <span className="text-warning">UP TO 80% OFF</span></p>
              </div>
             <img src={Smartwatch} alt="Google Play" className="app-icon" />

            </div>
          </div>

        
          <div className="carousel-item">
            <div className="banner-slide d-flex justify-content-between align-items-center px-5 py-4">
              <div className="text-area text-white">
                <h2 className="fw-bold mb-2">MegaMart Fashion Sale</h2>
                <p className="lead">TRENDY STYLES. <span className="text-warning">UP TO 60% OFF</span></p>
              </div>
              <img src="/assets/fashion.png" alt="Fashion" className="banner-img" />
            </div>
          </div>

        </div>

     
       <button className="custom-arrow left" >
  <i className="bi bi-chevron-left"></i>
</button>

<button className="custom-arrow right" >
  <i className="bi bi-chevron-right"></i>
</button>
      </div>
    </div>
  );
};

export default Banner;