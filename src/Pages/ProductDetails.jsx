import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hooks/useProducts";
import { ToastContainer } from "react-toastify";
import { updateList } from "../utils/localStorage";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((e) => String(e.id) === id);

  if (loading) return <p>Loading..⏳⏳</p>;
  const { image, name, category, price, material, description } = product || {};

  // const handleAddToWishlist = () => {
  //   toast.success("Successfully added this item")
  //   const existingList = JSON.parse(localStorage.getItem("wishlist"));
  //   let updateList = [];
  //   if (existingList) {
  //     const isDuplicate = existingList.some((p) => p.id === product.id);
  //     if (isDuplicate) return alert("Already added this item");
  //     updateList = [...existingList, product];
  //   } else {
  //     updateList.push(product);
  //   }
  //   localStorage.setItem("wishlist", JSON.stringify(updateList));
  // };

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
          <button
            onClick={()=> updateList(product)}
            to={`/product/${id}`}
            className="btn btn-outline"
          >
            Add to Wishlist
          </button>

          <ToastContainer
            position="top-left"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
