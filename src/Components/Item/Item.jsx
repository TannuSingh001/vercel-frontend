import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import { toast } from "react-toastify"; 

const Item = (props) => {
  const { addToCart } = useContext(ShopContext);
  const [added, setAdded] = useState(false); 

  const handleAddToCart = () => {
    addToCart(props.id);
    setAdded(true); 

    toast.success("⭐ Product added to cart!", {
      icon: "⭐",
      style: {
        fontSize: "15px",
        fontWeight: "600",
        padding: "14px 20px",
        borderRadius: "14px",
        background: "linear-gradient(135deg, #ff69b4, #87ceeb, #ffffff)", 
        color: "#333",
        boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
      },
      position: "top-center",
      closeOnClick: true,
      pauseOnHover: true,
    });
  };

  return (
    <div className="item">
      <Link to={`/product/${props.id}`}>
        <img
          onClick={() => window.scrollTo(0, 0)}
          src={props.image}
          alt={props.name}
        />
      </Link>
      <p>{props.name}</p>
      <div className="item-price">
        <div className="item-price-new">
          ${props.new_price}
          <div className="item-price-old">${props.old_price}</div>
        </div>
      </div>

    
      {!added ? (
        <button onClick={handleAddToCart}>Add to Cart</button>
      ) : (
        <span style={{ color: "green", fontWeight: "bold" }}>✔ Added</span>
      )}
    </div>
  );
};

export default Item;
