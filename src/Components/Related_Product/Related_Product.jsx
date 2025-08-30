import React from 'react';
import './Related_Product.css';
import data_product from '../Assest/data';
import Item from '../Item/Item'

const RelatedProduct = () => {
  return (
    <div className="relative-product">
      <h1>Related Products</h1>
      <hr/>
      <div className="relatedproduct-items">
        {data_product.map((item, i) => (
       <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>
    </div>
  );
};

export default RelatedProduct;

