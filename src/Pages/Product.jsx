import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
import Breadcrums from '../Components/Breadcrums/Breadcrums';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import Description from '../Components/Description/Description';
import Related_Product from '../Components/Related_Product/Related_Product';



import './Css/Product.css';

const Product = () => {
  const { ProductId } = useParams(); 
  const { all_product } = useContext(ShopContext);


  if (!all_product || all_product.length === 0) return <p>Loading products...</p>;


  const product = all_product.find(p => p.id == ProductId); // double equals allows string/number match

  if (!product) return <p>Product not found!</p>;

  return (
    <div className="product-page">

      <Breadcrums product={product} />

      {/* Main product display */}
      <ProductDisplay product={product} />
<Description product={product} />
<Related_Product/>
    </div>
  );
};

export default Product;


