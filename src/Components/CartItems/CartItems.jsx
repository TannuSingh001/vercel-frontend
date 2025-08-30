import React, { useContext, useState } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove from "../Assest/remove.png";
import { toast } from "react-toastify";

const CartItems = () => {
  const {
    getTotalCartAmount,
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
  } = useContext(ShopContext);

  const [showQR, setShowQR] = useState(false);

  const handleRemove = (id, name) => {
    removeFromCart(id);
    toast.info(`🗑️ ${name} has been removed from your cart.`, {
      style: {
        fontSize: "14px",
        borderRadius: "10px",
        background: "linear-gradient(135deg, #89cff0, #d3d3d3)", // skyblue-grey
        color: "#fff",
      },
    });
  };

  const handleIncrease = (id) => {
    addToCart(id);
  };

  const handleDecrease = (id, name) => {
    if (cartItems[id] > 1) {
      removeFromCart(id);
    } else {
      handleRemove(id, name);
    }
  };

  const shippingFee = 0;

  return (
    <div className="cartitems">
      {/* Header */}
      <div className="cartitems-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {/* Cart Items */}
      {all_product.map(
        (product) =>
          cartItems[product.id] > 0 && (
            <div key={product.id} className="cartitems-row">
              <img
                src={product.image}
                alt={product.name}
                className="cart-item-img"
              />
              <p>{product.name}</p>
              <p>${product.new_price}</p>

              {/* Quantity controls */}
              <div className="qty-controls">
                <button
                  className="qty-btn"
                  onClick={() => handleDecrease(product.id, product.name)}
                >
                  -
                </button>
                <span className="qty">{cartItems[product.id]}</span>
                <button
                  className="qty-btn"
                  onClick={() => handleIncrease(product.id)}
                >
                  +
                </button>
              </div>

              <p>${product.new_price * cartItems[product.id]}</p>
              <button
                onClick={() => handleRemove(product.id, product.name)}
                className="remove-btn"
              >
                <img src={remove} alt="Remove" />
              </button>
            </div>
          )
      )}

      {/* Empty Cart */}
      {Object.values(cartItems).every((qty) => qty === 0) && (
        <p className="empty-cart">🛒 Your cart is empty.</p>
      )}

      {/* Cart Totals */}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
        </div>
        <div className="cartitems-cart-item">
          <p>Subtotal</p>
          <p>${getTotalCartAmount()}</p>
        </div>
        <hr />
        <div className="cartitems-total-itemms">
          <p>Shipping Fee</p>
          <p>{shippingFee === 0 ? "Free" : `$${shippingFee}`}</p>
        </div>
        <hr />
        <div className="totalfees-cart">
          <h3>Total</h3>
          <h3>${getTotalCartAmount()}</h3>
        </div>
      </div>

      {/* Checkout & Shop More */}
      <div className="cart-actions-bottom">
        <button className="checkout-btn" onClick={() => setShowQR(true)}>
          Proceed to Checkout
        </button>
        <a href="/" className="shop-more">← Continue Shopping</a>
      </div>

      {/* Promo Code */}
      <div className="promocode">
        <p>If you have a promo code, enter it here</p>
        <div className="promo-items">
          <input type="text" placeholder="Your Promocode" />
          <button className="submit-btn">Submit</button>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="qr-modal">
          <div className="qr-content">
            <h2>Pay with PhonePe</h2>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ8iF4LVu1BbbGUIk1v_L8-zgMuWRxTbLbjA&s" 
              alt="PhonePe QR"
              className="qr-img"
            />
            <p>Scan this QR with PhonePe / any UPI app to complete payment.</p>
            <button className="close-btn" onClick={() => setShowQR(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartItems;
