import { toast } from "react-toastify";

export const loadWishList = () => {
  try {
    const data = localStorage.getItem("wishlist");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const updateList = (product) => {
  const wishList = loadWishList();
  toast.success("Successfully added this item");

  try {
    const isDuplicate = wishList.some((p) => p.id === product.id);
    if (isDuplicate) return alert("Already added in wishlist");
    const updatedWishList = [...wishList, product];
    localStorage.setItem("wishlist", JSON.stringify(updatedWishList));
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const removeFromWishList = (id) => {
  const wishList = loadWishList();

  try {
    const updatedWishList = wishList.filler((p) => p.id !== id);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishList));
  } catch (err) {
    console.log(err);
  }
};
