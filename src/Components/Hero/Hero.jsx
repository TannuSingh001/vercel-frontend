import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./Hero.css";
import hero from '../Assest/hero.png';

const Hero = () => {
  const navigate = useNavigate(); // Initialize navigate

  const goToWomenPage = () => {
    navigate("/women"); // Change this to your women page route
  };

  return (
    <div className="hero">
      {/* Left Content */}
      <div className="hero-content">
        <p className="tagline">NEW ARRIVALS ONLY</p>
        <h1 className="hero-title">
          new <span className="wave">👋</span> <br />
          collections <br /> for everyone
        </h1>
        <button className="hero-btn" onClick={goToWomenPage}>
          Latest Collection →
        </button>
      </div>

      {/* Right Image */}
      <div className="hero-image">
        <img src={hero} alt="Hero" />
      </div>
    </div>
  );
};

export default Hero;
