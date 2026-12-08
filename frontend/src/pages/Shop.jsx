
import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import API from "../api/axios";
import productsData from "../data/products";
import "./Shop.css";

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        setProducts(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        console.error("Products fetch error:", error.message);
        setProducts(productsData);
        setError("Showing locally saved products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    )
  ];

  let filteredProducts =
    selectedCategory === "All"
      ? [...products]
      : products.filter(
          (product) => product.category === selectedCategory
        );

  if (sortOrder === "low-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOrder === "name") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  return (
    <section className="shop-section">

      <div className="shop-heading">
        <span>THE NOVA COLLECTION</span>
        <h1>Explore Our Products</h1>
        <p>
          Discover thoughtfully selected products for your lifestyle.
        </p>
      </div>

      <div className="shop-toolbar">

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="shop-sort">
          <label htmlFor="sortProducts">Sort By:</label>

          <select
            id="sortProducts"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

      </div>

      <div className="shop-results">
        <p>
          {loading
            ? "Loading products..."
            : `${filteredProducts.length} Products Found`}
        </p>
      </div>

      {error && <p className="shop-error">{error}</p>}

      {loading ? (

        <p>Loading products...</p>

      ) : filteredProducts.length > 0 ? (

        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id || product.id}
              id={product._id || product.id}
              image={product.image}
              name={product.name}
              category={product.category}
              price={product.price}
              oldPrice={product.oldPrice}
              tag={product.tag}
              stock={product.stock}
            />
          ))}
        </div>

      ) : (

        <div className="shop-empty">
          <h2>No Products Found</h2>
          <p>Try selecting another category.</p>
        </div>

      )}

    </section>
  );
}

export default Shop;
