import React from 'react'
import "./Breadcrums.css";
import arrow from "../Assest/arrow.png";
const Breadcrums = (props) => {
    const {product}  =  props;
  return (
<div className="breadcrum">
  <span>HOME</span> <img src={arrow} alt="" />
  <span>SHOP</span> <img src={arrow} alt="" />
  <span>{product.category}</span> <img src={arrow} alt="" />
  <strong>{product.name}</strong>
</div>

  )
}

export default Breadcrums