import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Offers.css';
import b1 from '../Assest/b1.png';

const Offers = () => {
  const navigate = useNavigate();

  const handleCheckNow = () => {
    navigate('/kids'); // navigate to Kids page
  };

  return (
    <div className="offers-container">
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers For You</h1>
        <p>ONLY ON BEST SELLERS PRODUCTS</p>
        <button onClick={handleCheckNow}>Check NOW</button>
      </div>
      <div className="offers-right">
        <img src={b1} alt="Offer Banner" />
      </div>
    </div>
  );
};

export default Offers;
