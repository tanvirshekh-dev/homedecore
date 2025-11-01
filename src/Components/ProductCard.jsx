import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  const {image, name, category, price} = product;

    return (
        <div className="card bg-base-100 shadow-lg hover:scale-105 transition ease-in-out">
      <figure className="h-64 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>Category: {category}</p>
        <p>Price: {price}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
