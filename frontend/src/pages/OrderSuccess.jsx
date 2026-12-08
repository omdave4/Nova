
import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaBox, FaHome } from "react-icons/fa";
import "./OrderSuccess.css";

function OrderSuccess() {
  return (
    <section className="success-section">
      <div className="success-card">

        <div className="success-icon">
          <FaCheckCircle />
        </div>

        <span className="success-label">NOVA STORE</span>

        <h1>Thank You!</h1>

        <h2>Your Order Has Been Placed</h2>

        <p>
          Thank you for shopping with NOVA.
          Your order details have been received successfully.
        </p>

        <div className="success-info">
          <FaBox />
          <span>We are getting your order ready.</span>
        </div>

        <Link to="/shop" className="continue-shopping">
          Continue Shopping
        </Link>

        <Link to="/" className="home-link">
          <FaHome /> Back to Home
        </Link>

      </div>
    </section>
  );
}

export default OrderSuccess;
