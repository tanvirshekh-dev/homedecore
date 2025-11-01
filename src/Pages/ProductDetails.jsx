import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading, error } = useProducts();
  const product = products.find((e) => String(e.id) === id);

  if (loading) return <p>Loading..⏳⏳</p>;
  const { image, name, category, price, material, description } = product;

  return (
    <div className="card bg-base-100 shadow-lg border">
      <figure className="h-96 overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-3xl">{name}</h2>
        <p className="text-xl font-medium">{description}</p>
        <p>
          <span className="font-medium text-base">Category:</span> {category}
        </p>
        <p>
          <span className="font-medium text-base">Price:</span> {price}
        </p>
        <p>
          <span className="font-medium text-base">Type Of Material:</span>{" "}
          {material}
        </p>
        <div className="card-actions justify-end">
          <button to={`/product/${id}`} className="btn btn-outline">
            Add to Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
