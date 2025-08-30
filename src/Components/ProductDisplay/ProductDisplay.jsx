import React, { useContext, useState } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assest/star_icon.png";
import star_dull from "../Assest/star_dull.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  // toast state
  const [showToast, setShowToast] = useState(false);

  // handle add to cart
  const handleAddToCart = () => {
    addToCart(product.Id);

    // show styled toast
    setShowToast(true);

    // hide after 2.5s
    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  return (
    <div className="productdisplay">
      {/* LEFT SECTION */}
      <div className="productdisplay-left">
        <div className="product-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
          <img
            className="productdisplay-main-img"
            src={product.image}
            alt=""
          />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="productdisplayright">
        <h1>{product.name}</h1>

        {/* Stars */}
        <div className="productdisplay-img-star">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull} alt="" />
          <p>(122)</p>
        </div>

        {/* Price */}
        <div className="productdisplay-price">
          <span className="new-price">${product.new_price}</span>
          <span className="old-price">${product.old_price}</span>
        </div>

        {/* Description */}
        <div className="productdisplayright-description">
          <p>
            Comfortable and stylish, this casual shirt is perfect for everyday
            wear. Made with soft, breathable fabric to keep you cool and
            confident all day. Elevate your look with this elegant formal shirt.
            Tailored fit and premium fabric make it perfect for office and
            special occasions.
          </p>
        </div>

        {/* Sizes */}
        <div className="productdisplayright-size">
          <h1>Select Size</h1>
          <div className="productdisplayright-size">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XXL</div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button onClick={handleAddToCart}>ADD TO CART</button>

        {/* Category + Tags */}
        <div className="productdisplayright-category">
          <span>Category:</span> Women , Crop-Top , Kurti
        </div>
        <div className="productdisplayright-category">
          <span>Tags:</span> Modern, Latest
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="toast">
          ✅ {product.name} added to cart!
        </div>
      )}
    </div>
  );
};

export default ProductDisplay;
