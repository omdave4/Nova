
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import productsData from "../data/products";
import "./Search.css";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("novaProducts")) || productsData;
  });

  useEffect(() => {
    function updateProducts() {
      const savedProducts = JSON.parse(
        localStorage.getItem("novaProducts")
      );

      setProducts(savedProducts || productsData);
    }

    window.addEventListener("novaProductsUpdated", updateProducts);

    return () => {
      window.removeEventListener("novaProductsUpdated", updateProducts);
    };
  }, []);

  const filteredProducts = products.filter((product) => {
    return (
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <section className="search-section">
      <div className="search-heading">
        <span>FIND YOUR FAVORITE</span>
        <h1>Search Products</h1>
        <p>Discover something special from our collection.</p>
      </div>

      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search products or categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {searchTerm && (
          <button onClick={() => setSearchTerm("")}>
            Clear
          </button>
        )}
      </div>

      <div className="search-results">
        <div className="search-result-heading">
          <h2>{searchTerm ? "Search Results" : "All Products"}</h2>

          <span>{filteredProducts.length} Products Found</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-search-results">
            <h2>No Products Found</h2>
            <p>Try searching with another product name or category.</p>
          </div>
        ) : (
          <div className="search-product-grid">
            {filteredProducts.map((product) => (
              <div className="search-product-card" key={product.id}>
                <Link to={`/product/${product.id}`}>
                  <div className="search-product-image">
                    <img src={product.image} alt={product.name} />
                    <span>{product.tag}</span>
                  </div>
                </Link>

                <div className="search-product-info">
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>

                  <div className="search-product-price">
                    <strong>₹{product.price}</strong>
                    {product.oldPrice && <del>₹{product.oldPrice}</del>}
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    className="search-view-btn"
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

export default Search;
