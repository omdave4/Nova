
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaTrash } from "react-icons/fa";
import "./Wishlist.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  function loadWishlist() {
    const savedProducts = JSON.parse(
      localStorage.getItem("novaWishlist") || "[]"
    );

    setWishlist(savedProducts);
  }

  useEffect(() => {
    loadWishlist();

    window.addEventListener("novaWishlistUpdated", loadWishlist);

    return () => {
      window.removeEventListener("novaWishlistUpdated", loadWishlist);
    };
  }, []);

  function removeFromWishlist(id) {
    const updatedWishlist = wishlist.filter(
      (product) => product.id !== id
    );

    localStorage.setItem(
      "novaWishlist",
      JSON.stringify(updatedWishlist)
    );

    setWishlist(updatedWishlist);

    window.dispatchEvent(new Event("novaWishlistUpdated"));
  }

  return (
    <section className="wishlist-section">

      <div className="wishlist-heading">
        <span>YOUR FAVORITES</span>
        <h1>My Wishlist</h1>
        <p>Your favorite products, all in one place.</p>
      </div>

      <div className="wishlist-content">

        <div className="wishlist-count">
          <FaHeart />
          <span>{wishlist.length} Saved Products</span>
        </div>

        {wishlist.length === 0 ? (

          <div className="empty-wishlist">
            <FaHeart className="empty-heart" />
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite products by clicking the heart icon.</p>

            <Link to="/shop">
              Explore Products
            </Link>
          </div>

        ) : (

          <div className="wishlist-grid">

            {wishlist.map((product) => (

              <div className="wishlist-card" key={product.id}>

                <div className="wishlist-image">
                  <img src={product.image} alt={product.name} />

                  <button
                    className="remove-wishlist"
                    onClick={() => removeFromWishlist(product.id)}
                    title="Remove from Wishlist"
                  >
                    <FaTrash />
                  </button>
                </div>

                <div className="wishlist-info">

                  <span>{product.category}</span>
                  <h3>{product.name}</h3>

                  <div className="wishlist-price">
                    <strong>₹{product.price}</strong>
                    <del>₹{product.oldPrice}</del>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    className="wishlist-view-btn"
                  >
                    View Product
                  </Link>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Wishlist;
