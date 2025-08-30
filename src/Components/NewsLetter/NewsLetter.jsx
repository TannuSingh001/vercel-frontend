import React from 'react';
import './NewsLetter.css';

const NewsLetter = () => {
  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <h1>Get Exclusive Offers ON Your Email</h1>
        <p>Subscribe to our newsletter and stay updated</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Your Email id" />
          <button>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
