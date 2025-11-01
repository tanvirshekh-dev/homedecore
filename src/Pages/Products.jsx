import React from "react";
import useProducts from "../Hooks/useProducts";
import ProductCard from "../Components/ProductCard";

const Products = () => {
  const { products } = useProducts();
  return (
    <div>
      <div>
        <div className="flex justify-between items-center pb-6">
          <h1 className="text-3xl font-semibold">All Product <span>
            ({products.length}) Products Found </span></h1>
          <button to="/products" className="btn btn-outline font-medium">
            Search
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 container mx-auto">
          {products.map((product) => (
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
