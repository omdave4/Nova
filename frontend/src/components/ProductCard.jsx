
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import "./ProductCard.css";

function ProductCard({
  id,
  image,
  name,
  category,
  price,
  oldPrice,
  tag,
  stock = 0
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const product = {
    id,
    image,
    name,
    category,
    price,
    oldPrice,
    tag,
    stock
  };

  useEffect(() => {
    function checkWishlist() {
      const savedWishlist = JSON.parse(
        localStorage.getItem("novaWishlist") || "[]"
      );

      setIsWishlisted(
        savedWishlist.some((item) => item.id === id)
      );
    }

    checkWishlist();

    window.addEventListener("novaWishlistUpdated", checkWishlist);

    return () => {
      window.removeEventListener("novaWishlistUpdated", checkWishlist);
    };
  }, [id]);

  function toggleWishlist() {
    const savedWishlist = JSON.parse(
      localStorage.getItem("novaWishlist") || "[]"
    );

    let updatedWishlist;

    if (savedWishlist.some((item) => item.id === id)) {
      updatedWishlist = savedWishlist.filter(
        (item) => item.id !== id
      );
    } else {
      updatedWishlist = [...savedWishlist, product];
    }

    localStorage.setItem(
      "novaWishlist",
      JSON.stringify(updatedWishlist)
    );

    window.dispatchEvent(new Event("novaWishlistUpdated"));
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />

        {tag && <span className="product-tag">{tag}</span>}

        <button
          className={`wishlist-heart ${isWishlisted ? "active" : ""}`}
          onClick={toggleWishlist}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <FaHeart />
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>

        <h3>{name}</h3>

        <div className="product-price">
          <span>₹{price}</span>
          {oldPrice && <del>₹{oldPrice}</del>}
        </div>

        <p
          className={`product-stock ${
            stock <= 0
              ? "out-of-stock"
              : stock <= 5
              ? "low-stock"
              : "in-stock"
          }`}
        >
          {stock <= 0
            ? "Out of Stock"
            : stock <= 5
            ? `Only ${stock} left`
            : `In Stock: ${stock}`}
        </p>

        <Link to={`/product/${id}`} className="product-btn">
          View Product
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
