import React from 'react';
import "./Footer.css";
import footer from '../Assest/footer.png';
import { FaWhatsapp, FaInstagram, FaPinterest, FaCcVisa, FaCcMastercard, FaCcPaypal } from 'react-icons/fa';
import { SiPhonepe, SiPaytm } from "react-icons/si"; // PhonePe, Paytm logos

const Footer = () => {
  return (
    <div className="footer">
      {/* Logo */}
      <div className="footer-logo">
        <img src={footer} alt="Tannu Store Logo" />
        <p>Tannu <span>Store</span></p>
      </div>

    

      {/* Links */}
      <ul className="footer-links">
        <li><a href="#">Company</a></li>
        <li><a href="#">Product</a></li>
        <li><a href="#">Offices</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      {/* Social Icons */}
      <div className="footer-social-icon">
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
          <FaWhatsapp />
        </a>
        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
          <FaInstagram />
        </a>
        <a href="https://www.pinterest.com/" target="_blank" rel="noopener noreferrer">
          <FaPinterest />
        </a>
      </div>

      {/* Payment Methods */}
      <div className="footer-payment">
        <h4>We Accept</h4>
        <div className="payment-icons">
          <SiPhonepe />
          <SiPaytm />
          <FaCcVisa />
          <FaCcMastercard />
          <FaCcPaypal />
        </div>
        <p className="secure-text">🔒 100% Secure Payment</p>
      </div>


      <hr />
{/* Policies */}
      <div className="footer-policies">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Cookies</a>
      </div>
      {/* Copyright */}
      <p className="footer-copyright">
        &copy; {new Date().getFullYear()} Tannu Singh. All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
