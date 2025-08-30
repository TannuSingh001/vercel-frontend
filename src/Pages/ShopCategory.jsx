import React, { useContext } from 'react';
import './Css/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import drop from '../Components/Assest/drop.png';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const { all_product, alert } = useContext(ShopContext);

  return (
    <div className="shop-category">

      {/* ✅ Alert message */}
      {alert && (
        <div className={`alert ${alert.type}`}>
          {alert.message}
        </div>
      )}

      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of {all_product.length} products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={drop} alt="sort" />
        </div>
      </div>

      <div className="shopcategory-products">
        {all_product
          .filter((item) => item.category === props.category)
          .map((product, index) => (
            <Item
              key={index}
              id={product.id}
              name={product.name}
              image={product.image}
              new_price={product.new_price}
              old_price={product.old_price}
            />
          ))}
      </div>
    </div>
  );
};

export default ShopCategory;
