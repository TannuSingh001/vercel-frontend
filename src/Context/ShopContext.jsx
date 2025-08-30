// src/context/ShopContext.js
import React, { createContext, useState, useEffect } from "react";
import all_product_data from "../Components/Assest/all_product";

// Create Context
export const ShopContext = createContext();

// Initialize cart with product IDs
const getDefaultCart = () => {
  let cart = {};
  all_product_data.forEach((item) => {
    cart[item.id] = 0;
  });
  return cart;
};

const ShopContextProvider = ({ children }) => {
  const [all_product, setAllProduct] = useState([]);
  const [cartItems, setCartItems] = useState(getDefaultCart());

  // Load products on mount
  useEffect(() => {
    if (Array.isArray(all_product_data)) setAllProduct(all_product_data);
  }, []);

  // Add product to cart
  const addToCart = (id) => {
    if (!Array.isArray(all_product)) {
      console.error("Products not loaded yet");
      return;
    }

    const productExists = all_product.find(
      (item) => item?.id?.toString() === id?.toString()
    );

    if (!productExists) {
      console.error("Product not found for id:", id);
      return;
    }

    setCartItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[id] > 1) {
        updated[id] -= 1;
      } else {
        updated[id] = 0;
      }
      return updated;
    });
  };

  // Get total cart amount
  const getTotalCartAmount = () => {
    let totalAmount = 0;

    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = all_product.find(
          (product) => product?.id?.toString() === item?.toString()
        );
        if (itemInfo && itemInfo.new_price) {
          totalAmount += itemInfo.new_price * cartItems[item];
        }
      }
    }

    return Number(totalAmount.toFixed(2));
  };

  // Get total cart items count
  const getTotalCartItems = () => {
    return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
  };

  return (
    <ShopContext.Provider
      value={{
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        getTotalCartItems,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
