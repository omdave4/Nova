
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FaStar, FaShoppingBag, FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import API from "../api/axios";
import productsData from "../data/products";
import "./ProductDetails.css";

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Products loading error:", error);
        setProducts(productsData);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const product = products.find(
    (item) => String(item._id || item.id) === String(id)
  );

  const productId = product?._id || product?.id;

  useEffect(() => {
    if (!productId) {
      setReviews([]);
      return;
    }

    try {
      const savedReviews = JSON.parse(
        localStorage.getItem("novaReviews") || "{}"
      );

      setReviews(savedReviews[productId] || []);
    } catch (error) {
      console.error("Reviews loading error:", error);
      setReviews([]);
    }
  }, [productId]);

  if (loading) {
    return (
      <div className="product-not-found">
        <h2>Loading Product...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  function submitReview(e) {
    e.preventDefault();

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString()
    };

    try {
      const allReviews = JSON.parse(
        localStorage.getItem("novaReviews") || "{}"
      );

      const updatedReviews = [
        ...(allReviews[productId] || []),
        newReview
      ];

      allReviews[productId] = updatedReviews;

      localStorage.setItem("novaReviews", JSON.stringify(allReviews));

      setReviews(updatedReviews);
      setName("");
      setRating(5);
      setComment("");
    } catch (error) {
      console.error("Review saving error:", error);
      alert("Unable to save review. Please try again.");
    }
  }

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + Number(review.rating), 0) /
        reviews.length
      ).toFixed(1)
    : "0.0";

  const discount =
    product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  return (
    <>
      <section className="product-details">
        <div className="details-image">
          {product.tag && (
            <span className="details-image-tag">{product.tag}</span>
          )}

          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="details-info">
          <Link to="/shop" className="details-back-top">
            <FaArrowLeft /> Back to Shop
          </Link>

          <span className="details-category">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="product-rating">
            <span className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  color={
                    star <= Math.round(Number(averageRating))
                      ? "#d9a441"
                      : "#ddd"
                  }
                />
              ))}
            </span>

            <span>
              {averageRating} ({reviews.length} Reviews)
            </span>
          </div>

          <div className="details-price">
            <span>₹{Number(product.price).toLocaleString("en-IN")}</span>

            {product.oldPrice > product.price && (
              <>
                <del>
                  ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                </del>
                <span className="details-discount">{discount}% OFF</span>
              </>
            )}
          </div>

          <p className="details-description">
            {product.description ||
              "Discover premium quality and thoughtful design with this exclusive NOVA collection product."}
          </p>

          <div
            className={`details-stock ${
              product.stock > 0 ? "available" : "unavailable"
            }`}
          >
            <FaCheckCircle />
            {product.stock > 0
              ? product.stock <= 5
                ? `Only ${product.stock} left in stock`
                : `In Stock (${product.stock} available)`
              : "Out of Stock"}
          </div>

          <button
            className="details-btn"
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0 || !addToCart}
          >
            <FaShoppingBag />
            {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>

          <div className="details-extra">
            <div>
              <span>Product Category</span>
              <strong>{product.category}</strong>
            </div>

            <div>
              <span>Product Quality</span>
              <strong>Premium</strong>
            </div>

            <div>
              <span>Brand</span>
              <strong>NOVA STORE</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-heading">
          <span>CUSTOMER FEEDBACK</span>
          <h2>Reviews & Ratings</h2>
          <p>
            {reviews.length} customer reviews · Average rating: {averageRating}/5
          </p>
        </div>

        <div className="reviews-container">
          <div className="review-form">
            <h3>Write a Review</h3>

            <form onSubmit={submitReview}>
              <label>Your Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
              />

              <label>Your Rating</label>

              <div className="rating-input">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    onClick={() => setRating(star)}
                    color={star <= rating ? "#d9a441" : "#ccc"}
                  />
                ))}
              </div>

              <label>Your Review</label>

              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience..."
                rows="4"
                required
              />

              <button type="submit" className="review-submit-btn">
                Submit Review
              </button>
            </form>
          </div>

          <div className="reviews-list">
            <h3>Customer Reviews</h3>

            {reviews.length === 0 ? (
              <div className="no-reviews">
                <FaStar />
                <p>No reviews yet. Be the first to review this product.</p>
              </div>
            ) : (
              [...reviews].reverse().map((review) => (
                <div className="review-card" key={review.id}>
                  <div className="review-user">
                    <div className="review-avatar">
                      {review.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <h4>{review.name}</h4>
                      <small>{review.date}</small>
                    </div>
                  </div>

                  <div className="review-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        color={star <= review.rating ? "#d9a441" : "#ccc"}
                      />
                    ))}
                  </div>

                  <p>{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;
