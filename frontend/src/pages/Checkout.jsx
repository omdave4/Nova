
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    const cartItems = JSON.parse(
      localStorage.getItem("novaCart") || "[]"
    );

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/shop");
      return;
    }

    const totalAmount = cartItems.reduce(
      (total, item) =>
        total + item.price * (item.quantity || 1),
      0
    );

    const newOrder = {
      orderId: "NOVA" + Date.now(),

      customer: formData,

      products: cartItems.map((item) => {
        const product = {
          name: item.name,
          image: item.image || "",
          price: Number(item.price),
          quantity: Number(item.quantity || 1)
        };

        const productId = item._id || item.id;

        if (
          typeof productId === "string" &&
          /^[0-9a-fA-F]{24}$/.test(productId)
        ) {
          product.productId = productId;
        }

        return product;
      }),

      totalAmount,
      status: "Order Placed"
    };

    try {
      setLoading(true);

      // Save order in MongoDB
      const response = await API.post(
        "/orders",
        newOrder
      );

      const savedOrder = response.data.order;

      // Save order in localStorage for existing pages
      const previousOrders = JSON.parse(
        localStorage.getItem("novaOrders") || "[]"
      );

      localStorage.setItem(
        "novaOrders",
        JSON.stringify([...previousOrders, savedOrder])
      );

      localStorage.setItem(
        "novaLatestOrder",
        JSON.stringify(savedOrder)
      );

      // Clear cart
      localStorage.setItem("novaCart", "[]");

      window.dispatchEvent(new Event("novaOrderPlaced"));
      window.dispatchEvent(new Event("novaOrdersUpdated"));

      navigate("/order-success");

    } catch (error) {
      console.error("Order placement error:", error);

      alert(
        error.response?.data?.message ||
        "Order could not be placed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="checkout-section">

      <div className="checkout-heading">
        <span>NOVA STORE</span>
        <h1>Checkout</h1>
        <p>Complete your details for delivery.</p>
      </div>

      <div className="checkout-container">

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >

          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter mobile number"
            pattern="[0-9]{10}"
            title="Enter a valid 10 digit mobile number"
            required
          />

          <label>Full Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="House number, street, area"
            required
          />

          <div className="checkout-row">

            <div>
              <label>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                required
              />
            </div>

            <div>
              <label>PIN Code</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="PIN Code"
                pattern="[0-9]{6}"
                title="Enter a valid 6 digit PIN code"
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="place-order-btn"
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <Link to="/cart" className="back-to-cart">
            Back to Cart
          </Link>

        </form>

      </div>

    </section>
  );
}

export default Checkout;
