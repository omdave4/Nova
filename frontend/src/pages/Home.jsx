import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import API from "../api/axios";
import productsData from "../data/products";
function Home() {
  const [products, setProducts] = useState(productsData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        setProducts(response.data);
      } catch (error) {
        console.error("Products fetch error:", error.message);
        setProducts(productsData);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">NEW COLLECTION 2026</span>

          <h1>
            Find Your<br />
            Own <span>Style.</span>
          </h1>

          <p>
            Discover products that match your personality.
            Explore our latest collection and make every
            moment special.
          </p>

          <Link to="/shop" className="shop-btn">
            Explore Collection
          </Link>

          <div className="hero-info">
            <div>
              <h3>{products.length}+</h3>
              <span>Products</span>
            </div>

            <div>
              <h3>10K+</h3>
              <span>Happy Customers</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.pexels.com/photos/12324552/pexels-photo-12324552.jpeg?auto=compress&cs=tinysrgb&w=1000"
            alt="NOVA Collection"
          />

          <div className="image-label">
            <span>NEW ARRIVAL</span>
            <h3>Discover More</h3>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <span>OUR COLLECTION</span>
          <h2>Featured Products</h2>
          <p>Carefully selected products for your everyday style.</p>
        </div>

        <div className="product-grid">
          {loading ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p>No products available.</p>
          ) : (
            products.slice(0, 4).map((product) => (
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
            ))
          )}
        </div>
      </section>
    </>
  );
}

export default Home;
