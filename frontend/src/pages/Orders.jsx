
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaBoxOpen,
  FaShoppingBag,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaCalendarAlt
} from "react-icons/fa";

import API from "../api/axios";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        setError("");

        const response = await API.get("/orders");

        const fetchedOrders = Array.isArray(response.data)
          ? response.data
          : [];

        setOrders(fetchedOrders);
      } catch (err) {
        console.error("Orders fetch error:", err);

        setError(
          "Unable to load orders. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }

    loadOrders();

    window.addEventListener("novaOrdersUpdated", loadOrders);

    return () => {
      window.removeEventListener(
        "novaOrdersUpdated",
        loadOrders
      );
    };
  }, []);

  return (
    <section className="orders-section">

      <div className="orders-header">
        <div>
          <span className="orders-subtitle">YOUR ACCOUNT</span>
          <h1>My Orders</h1>
          <p>Track and manage all your purchases.</p>
        </div>

        <Link to="/shop" className="orders-shop-btn">
          <FaShoppingBag />
          Continue Shopping
        </Link>
      </div>

      <div className="orders-content">

        <div className="orders-count">
          <FaBoxOpen />
          <span>
            {loading
              ? "Loading Orders..."
              : `${orders.length} ${
                  orders.length === 1 ? "Order" : "Orders"
                } Found`}
          </span>
        </div>

        {loading ? (

          <div className="no-orders">
            <h2>Loading Orders...</h2>
          </div>

        ) : error ? (

          <div className="no-orders">
            <h2>Unable to Load Orders</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>

        ) : orders.length === 0 ? (

          <div className="no-orders">
            <div className="no-orders-icon">
              <FaBoxOpen />
            </div>

            <h2>No Orders Yet</h2>

            <p>
              You haven't placed any orders.
              Start exploring our collection.
            </p>

            <Link to="/shop">
              Explore Products
            </Link>
          </div>

        ) : (

          <div className="orders-list">

            {orders.map((order) => (

              <div
                className="order-card"
                key={order._id || order.orderId}
              >

                <div className="order-card-header">

                  <div className="order-id-section">
                    <span>ORDER NUMBER</span>
                    <h3>{order.orderId}</h3>
                  </div>

                  <div className="order-status">
                    <FaCheckCircle />
                    {order.status || "Order Placed"}
                  </div>

                </div>

                <div className="order-meta">

                  <div>
                    <FaCalendarAlt />
                    <span>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : order.orderDate || "Date unavailable"}
                    </span>
                  </div>

                  <div>
                    <FaBoxOpen />
                    <span>
                      {(order.products || []).length} Products
                    </span>
                  </div>

                </div>

                <div className="order-product-list">

                  {(order.products || []).map((product, index) => (

                    <div
                      className="order-product"
                      key={`${product.productId || product.name}-${index}`}
                    >

                      <div className="order-product-image">
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      </div>

                      <div className="order-product-details">
                        <h4>{product.name}</h4>

                        <p>
                          Quantity: {product.quantity || 1}
                        </p>
                      </div>

                      <div className="order-product-price">
                        ₹{Number(product.price || 0).toLocaleString("en-IN")}
                      </div>

                    </div>

                  ))}

                </div>

                <div className="order-card-footer">

                  <div className="delivery-info">
                    <FaMapMarkerAlt />

                    <div>
                      <span>DELIVERING TO</span>

                      <p>
                        {order.customer?.name || "Customer"}
                      </p>

                      <small>
                        {order.customer?.address || ""}
                        {order.customer?.city
                          ? `, ${order.customer.city}`
                          : ""}
                        {order.customer?.pincode
                          ? ` ${order.customer.pincode}`
                          : ""}
                      </small>
                    </div>
                  </div>

                  <div className="order-total">
                    <span>TOTAL AMOUNT</span>
                    <h2>
                      ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                    </h2>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Orders;
