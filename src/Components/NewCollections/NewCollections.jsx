import React, { useState } from 'react';
import './NewCollections.css';
import new_collections from '../Assest/new_collection';
import Item from '../Item/Item';

export const NewCollection = () => {
  const [cartItems, setCartItems] = useState([]);

  // function to add item to cart
  const addToCart = (item) => {
    if (!cartItems.find((cartItem) => cartItem.id === item.id)) {
      setCartItems([...cartItems, item]);
    }
  };

  return (
    <div className="new-collections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_collections.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
            addToCart={() => addToCart(item)}
            inCart={cartItems.some((cartItem) => cartItem.id === item.id)}
          />
        ))}
      </div>
    </div>
  );
};
