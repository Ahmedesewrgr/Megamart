import React from 'react';
import './Footer.css';
import appStore from '../assets/app-store.png';
import googlePlay from '../assets/google-play.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-columns">


          <div className="footer-column">
           <h3>Megamart</h3>
           <br />
            <h4>Contact Us</h4>
            <p>WhatsApp: <a href="https://wa.me/12029182132">+1 202-918-2132</a></p>
            <p>Call Us: <a href="tel:+12029182132">+1 202-918-2132</a></p>
          <h4>Download App</h4>
           <div className="app-icons">
    <a href="#">
      <img src={appStore} alt="App Store" className="app-icon" />

    </a>
    <a href="#">
      <img src={googlePlay} alt="Google Play" className="app-icon" />

    </a>
  </div>

          </div>

         

          <div className="footer-column">
            <h4>Most Popular Categories</h4>
            <ul>
              <li>Staples</li>
              <li>Beverages</li>
              <li>Personal Care</li>
              <li>Home Care</li>
              <li>Baby Care</li>
              <li>Vegetables & Fruits</li>
              <li>Snacks & Foods</li>
              <li>Dairy & Bakery</li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Customer Services</h4>
            <ul>
              <li>About Us</li>
              <li>Terms & Conditions</li>
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>E-waste Policy</li>
              <li>Cancellation & Return Policy</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2022 All rights reserved. Reliance Retail Ltd.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;