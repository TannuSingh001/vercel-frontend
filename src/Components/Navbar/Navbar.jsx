import React, { useContext, useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../Assest/logo.png";
import cart_icon from "../Assest/cart_icon.png";
import { Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const { getTotalCartItems } = useContext(ShopContext);
  const navigate = useNavigate();

 
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); 
  }, []);


  const handleLogout = () => {
    localStorage.removeItem("token"); 
    setIsLoggedIn(false);
    navigate("/login"); 
  };

  return (
    <div className="Navbar">
     
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>
          <span>Tannu</span> Store
        </p>
      </div>

     
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

   
      <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <li
          className={menu === "shop" ? "active" : ""}
          onClick={() => setMenu("shop")}
        >
          <Link to="/">Shop</Link>
        </li>

        <li
          className={menu === "mens" ? "active" : ""}
          onClick={() => setMenu("mens")}
        >
          <Link to="/men">Men</Link>
        </li>

        <li
          className={menu === "womens" ? "active" : ""}
          onClick={() => setMenu("womens")}
        >
          <Link to="/women">Women</Link>
        </li>

        <li
          className={menu === "kids" ? "active" : ""}
          onClick={() => setMenu("kids")}
        >
          <Link to="/kids">Kids</Link>
        </li>
      </ul>

      {/* Right Side */}
      <div className="nav-login-cart">
        {isLoggedIn ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login" onClick={() => setMenuOpen(false)}>
            <button>Login</button>
          </Link>
        )}

        <Link to="/cart">
          <img src={cart_icon} alt="cart" />
        </Link>
        <div className="nav-vcartcount">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
