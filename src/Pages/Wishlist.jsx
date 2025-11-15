import React, { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Products from "./Products";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("wishlist"));
    if (saveList) {
      setWishlist(saveList);
    }
  }, []);

  if (!wishlist.length) {
    return <p className="text-center my-40 text-4xl text-gray-400 font-semibold">No data available</p>
  }

  const sortedItem = (() => {
    if (sortOrder === "price-asc") {
      return [...wishlist].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      return [...wishlist].sort((a, b) => b.price - a.price);
    } else {
      return wishlist;
    }
  })();

  const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("wishlist"));
    let updateList = existingList.filter((p) => p.id !== id);
    // to instant delete item update ui.
    setWishlist(updateList);
    localStorage.setItem("wishlist", JSON.stringify(updateList));
  };

  // generate chart data
  const totalsByCategory = {};
  wishlist.forEach((product) => {
    const category = product.category;

    totalsByCategory[category] =
      (totalsByCategory[category] || 0) + product.price;
  });

  const chartData = Object.keys(totalsByCategory).map((category) => ({
    category: category,
    total: totalsByCategory[category],
  }));
  console.log(chartData);

  return (
    <div>
      <div className="flex justify-between items-center pb-6">
        <h1 className="text-3xl font-semibold">
          Wishlist{" "}
          <span className="text-lg text-gray-400">
            ({sortedItem.length}) Products Found{" "}
          </span>
        </h1>

        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort By Value</option>
            <option value="price-asc">Low-&gt;Heigh</option>
            <option value="price-desc">Heigh-&gt;Low</option>
          </select>
        </label>
      </div>

      <div className="space-y-3">
        {sortedItem.map((p) => (
          <div key={p.id} className="card card-side bg-base-100 shadow border">
            <figure>
              <img
                className="w-40 h-28 object-cover"
                src={p.image}
                alt={p.name}
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title">{p.name}</h3>
              <p className="text-base-content/70">{p.category}</p>
            </div>
            <div className="pr-4 flex items-center gap-3">
              <div className="font-semibold">${p.price}</div>
              <button
                className="btn btn-outline"
                onClick={() => handleRemove(p.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* chart */}
      <div>
        <h2 className="text-2xl font-semibold mt-16 mb-4">Wishlist Chart</h2>
        <div className="bg-base-100 border rounded-xl p-4 w-full h-80">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
