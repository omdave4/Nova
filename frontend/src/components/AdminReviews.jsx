
import React, { useEffect, useState } from "react";
import {
  FaStar,
  FaTrash,
  FaCommentDots
} from "react-icons/fa";

function AdminReviews() {
  const [reviews, setReviews] = useState([]);

  function loadReviews() {
    const savedReviews = JSON.parse(
      localStorage.getItem("novaReviews") || "{}"
    );

    const allReviews = Object.entries(savedReviews).flatMap(
      ([productId, productReviews]) => {
        if (!Array.isArray(productReviews)) return [];

        return productReviews.map((review, index) => ({
          ...review,
          productId,
          reviewKey: `${productId}-${index}`
        }));
      }
    );

    setReviews(allReviews);
  }

  useEffect(() => {
    loadReviews();

    window.addEventListener("novaReviewsUpdated", loadReviews);

    return () => {
      window.removeEventListener("novaReviewsUpdated", loadReviews);
    };
  }, []);

  function deleteReview(productId, reviewKey) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    const savedReviews = JSON.parse(
      localStorage.getItem("novaReviews") || "{}"
    );

    const index = Number(reviewKey.split("-").pop());

    if (Array.isArray(savedReviews[productId])) {
      savedReviews[productId] = savedReviews[productId].filter(
        (_, reviewIndex) => reviewIndex !== index
      );
    }

    localStorage.setItem(
      "novaReviews",
      JSON.stringify(savedReviews)
    );

    loadReviews();
    window.dispatchEvent(new Event("novaReviewsUpdated"));

    alert("Review deleted successfully!");
  }

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "25px",
        background: "#fff",
        boxShadow: "0 5px 25px rgba(0,0,0,0.04)"
      }}
    >
      <div style={{ marginBottom: "25px" }}>
        <h2 style={{ color: "#17251f" }}>
          <FaCommentDots /> Reviews Management
        </h2>

        <p style={{ color: "#888", fontSize: "13px" }}>
          View and manage customer product reviews.
        </p>
      </div>

      <div
        style={{
          background: "#f8f7f3",
          padding: "20px",
          marginBottom: "25px"
        }}
      >
        <span style={{ color: "#777", fontSize: "13px" }}>
          Total Reviews
        </span>

        <h2 style={{ color: "#17251f", margin: "5px 0" }}>
          {reviews.length}
        </h2>
      </div>

      {reviews.length === 0 ? (
        <div style={{ textAlign: "center", padding: "35px" }}>
          <FaCommentDots
            style={{ fontSize: "35px", color: "#aaa" }}
          />

          <h3 style={{ color: "#17251f", marginTop: "12px" }}>
            No Reviews Yet
          </h3>

          <p style={{ color: "#888" }}>
            Customer reviews will appear here.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "15px" }}>
          {reviews.map((review) => (
            <div
              key={review.reviewKey}
              style={{
                border: "1px solid #eee",
                padding: "18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "15px",
                flexWrap: "wrap"
              }}
            >
              <div style={{ flex: 1 }}>
                <h3 style={{ color: "#17251f", fontSize: "15px" }}>
                  {review.name || review.userName || "Customer"}
                </h3>

                <div
                  style={{
                    display: "flex",
                    gap: "4px",
                    color: "#d49b36",
                    margin: "8px 0"
                  }}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <FaStar
                      key={index}
                      style={{
                        opacity: index < Number(review.rating || 0) ? 1 : 0.25
                      }}
                    />
                  ))}
                </div>

                <p style={{ color: "#777", fontSize: "13px" }}>
                  {review.comment || review.message || "No comment provided."}
                </p>

                <p style={{
                  color: "#a17b4b",
                  fontSize: "12px",
                  marginTop: "8px"
                }}>
                  Product ID: {review.productId}
                </p>
              </div>

              <button
                onClick={() =>
                  deleteReview(review.productId, review.reviewKey)
                }
                style={{
                  padding: "10px 13px",
                  background: "#fff0f0",
                  color: "#d33",
                  border: "none",
                  cursor: "pointer"
                }}
                title="Delete Review"
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminReviews;
