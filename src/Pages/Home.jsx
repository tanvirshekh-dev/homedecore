import React from "react";
import { Link } from "react-router";
import ProductCard from "../Components/ProductCard";
import useProducts from "../Hooks/useProducts";
import SkeletonLoader from "../Components/SkeletonLoader";

const Home = () => {
  const { loading, products } = useProducts();

  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      <div className="flex justify-between items-center pb-6">
        <h1 className="text-3xl font-semibold">Featured Product</h1>
        <Link to="/products" className="btn btn-outline font-medium">
          All Products
        </Link>
      </div>
      {loading ? (
        <SkeletonLoader></SkeletonLoader>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 container mx-auto">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
