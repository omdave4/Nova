
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBox,
  FaPlus,
  FaTrash,
  FaShoppingBag,
  FaSignOutAlt,
  FaClipboardList,
  FaEdit,
  FaSave,
  FaTimes,
  FaWarehouse,
  FaExclamationTriangle
} from "react-icons/fa";

import API from "../api/axios";
import AdminCustomers from "../components/AdminCustomers";
import AdminReviews from "../components/AdminReviews";
import "./Admin.css";

function Admin() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    oldPrice: "",
    image: "",
    tag: "NEW",
    stock: ""
  });

  const [orderStatuses] = useState([
    "Order Placed",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
  ]);

  // Fetch Products from MongoDB
  async function fetchProducts() {
    try {
      setLoadingProducts(true);

      const response = await API.get("/products");

      setProducts(
        Array.isArray(response.data) ? response.data : []
      );

    } catch (error) {
      console.error("Products fetch error:", error);
      alert("Unable to load products from MongoDB.");
    } finally {
      setLoadingProducts(false);
    }
  }

  // Fetch Orders from MongoDB
  async function fetchOrders() {
    try {
      setLoadingOrders(true);

      const response = await API.get("/orders");

      setOrders(
        Array.isArray(response.data) ? response.data : []
      );

    } catch (error) {
      console.error("Orders fetch error:", error);
      alert("Unable to load orders from MongoDB.");
    } finally {
      setLoadingOrders(false);
    }
  }

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Logout
  function handleAdminLogout() {
    localStorage.removeItem("novaAdminLoggedIn");
    alert("Admin logged out successfully!");
    navigate("/admin-login");
  }

  // Form Input
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Reset Form
  function resetForm() {
    setFormData({
      name: "",
      category: "",
      price: "",
      oldPrice: "",
      image: "",
      tag: "NEW",
      stock: ""
    });

    setEditingId(null);
  }

  // Add / Update Product
  async function handleSubmit(e) {
    e.preventDefault();

    if (saving) return;

    const productData = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice || 0),
      image: formData.image.trim(),
      tag: formData.tag,
      stock: Number(formData.stock)
    };

    try {
      setSaving(true);

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        alert("Product updated successfully!");
      } else {
        await API.post("/products", productData);
        alert("Product added successfully!");
      }

      resetForm();
      await fetchProducts();

      window.dispatchEvent(new Event("novaProductsUpdated"));

    } catch (error) {
      console.error("Product save error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to save product."
      );

    } finally {
      setSaving(false);
    }
  }

  // Edit Product
  function handleEditProduct(product) {
    setEditingId(product._id);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: String(product.price ?? ""),
      oldPrice: String(product.oldPrice ?? ""),
      image: product.image || "",
      tag: product.tag || "NEW",
      stock: String(product.stock ?? 0)
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Delete Product
  async function handleDeleteProduct(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);

      if (editingId === id) {
        resetForm();
      }

      alert("Product deleted successfully!");

      await fetchProducts();

      window.dispatchEvent(new Event("novaProductsUpdated"));

    } catch (error) {
      console.error("Product delete error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete product."
      );
    }
  }

  // Update Order Status in MongoDB
  async function updateOrderStatus(orderId, newStatus) {
    try {
      await API.put(`/orders/${orderId}`, {
        status: newStatus
      });

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );

      alert("Order status updated successfully!");

      window.dispatchEvent(new Event("novaOrdersUpdated"));

    } catch (error) {
      console.error("Order status update error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update order status."
      );
    }
  }

  // Dashboard Calculations
  const totalSales = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce(
      (total, order) => total + Number(order.totalAmount || 0),
      0
    );

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const outOfStockProducts = products.filter(
    (product) => Number(product.stock || 0) <= 0
  ).length;

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.stock || 0) > 0 &&
      Number(product.stock || 0) <= 5
  ).length;

  const totalCategories = new Set(
    products.map((product) => product.category)
  ).size;

  return (
    <section className="admin-section">

      {/* Header */}

      <div className="admin-header">
        <div>
          <span>NOVA STORE MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Manage your store, products and customer orders.</p>
        </div>

        <button
          onClick={handleAdminLogout}
          style={{
            padding: "13px 20px",
            background: "#17251f",
            color: "#fff",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

      {/* Dashboard Statistics */}

      <div className="admin-stats">

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <FaBox />
          </div>
          <div>
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <FaShoppingBag />
          </div>
          <div>
            <span>Total Categories</span>
            <h2>{totalCategories}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <FaClipboardList />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <FaShoppingBag />
          </div>
          <div>
            <span>Total Sales (excluding cancelled)</span>
            <h2>₹{totalSales.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <FaWarehouse />
          </div>
          <div>
            <span>Total Stock Units</span>
            <h2>{totalStock}</h2>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon">
            <FaExclamationTriangle />
          </div>
          <div>
            <span>Out of Stock</span>
            <h2>{outOfStockProducts}</h2>
          </div>
        </div>

      </div>

      {/* Stock Alerts */}

      {(outOfStockProducts > 0 || lowStockProducts > 0) && (
        <div
          style={{
            background: "#fff8ed",
            border: "1px solid #f0dfc5",
            padding: "18px",
            marginBottom: "25px"
          }}
        >
          <h3 style={{ color: "#17251f", marginBottom: "10px" }}>
            <FaExclamationTriangle /> Inventory Alerts
          </h3>

          <p style={{ color: "#b7791f", marginBottom: "5px" }}>
            Low Stock Products: {lowStockProducts}
          </p>

          <p style={{ color: "#d93636" }}>
            Out of Stock Products: {outOfStockProducts}
          </p>
        </div>
      )}

      {/* Product Management */}

      <div className="admin-content">

        <div className="admin-form-card">

          <h2>
            {editingId ? <FaEdit /> : <FaPlus />}
            {editingId ? " Edit Product" : " Add New Product"}
          </h2>

          <form onSubmit={handleSubmit}>

            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />

            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Example: Home Decor"
              required
            />

            <div className="admin-form-row">
              <div>
                <label>Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>

              <div>
                <label>Old Price (₹)</label>
                <input
                  type="number"
                  name="oldPrice"
                  value={formData.oldPrice}
                  onChange={handleChange}
                  min="0"
                />
              </div>
            </div>

            <label>Stock Quantity</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Enter available quantity"
              min="0"
              required
            />

            <label>Product Image URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL"
              required
            />

            <label>Product Tag</label>
            <select
              name="tag"
              value={formData.tag}
              onChange={handleChange}
            >
              <option value="NEW">NEW</option>
              <option value="POPULAR">POPULAR</option>
              <option value="EXCLUSIVE">EXCLUSIVE</option>
              <option value="HANDCRAFTED">HANDCRAFTED</option>
              <option value="SALE">SALE</option>
            </select>

            <button
              type="submit"
              className="admin-add-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : (
                <>
                  {editingId ? <FaSave /> : <FaPlus />}
                  {editingId ? " Update Product" : " Add Product"}
                </>
              )}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                style={{
                  width: "100%",
                  marginTop: "10px",
                  padding: "12px",
                  background: "#eee",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <FaTimes /> Cancel Edit
              </button>
            )}

          </form>
        </div>

        {/* Manage Products */}

        <div className="admin-products-card">
          <h2>Manage Products</h2>

          {loadingProducts ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p className="admin-empty">No products available.</p>
          ) : (
            <div className="admin-product-list">

              {products.map((product) => {
                const stock = Number(product.stock || 0);

                return (
                  <div
                    className="admin-product-item"
                    key={product._id}
                  >

                    <img src={product.image} alt={product.name} />

                    <div className="admin-product-details">
                      <h3>{product.name}</h3>
                      <span>{product.category}</span>
                      <strong>₹{product.price}</strong>

                      <p
                        style={{
                          marginTop: "7px",
                          fontSize: "13px",
                          fontWeight: "600",
                          color:
                            stock <= 0
                              ? "#d93636"
                              : stock <= 5
                              ? "#c58a24"
                              : "#26965a"
                        }}
                      >
                        {stock <= 0
                          ? "Out of Stock"
                          : stock <= 5
                          ? `Low Stock: ${stock} units`
                          : `In Stock: ${stock} units`}
                      </p>
                    </div>

                    <button
                      onClick={() => handleEditProduct(product)}
                      title="Edit Product"
                      style={{
                        padding: "10px",
                        background: "#17251f",
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        marginRight: "8px"
                      }}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDeleteProduct(product._id)}
                      title="Delete Product"
                    >
                      <FaTrash />
                    </button>

                  </div>
                );
              })}

            </div>
          )}
        </div>

      </div>

      {/* Customer Management */}

      <AdminCustomers />

      {/* Reviews Management */}

      <AdminReviews />

      {/* Orders Management */}

      <div
        style={{
          marginTop: "40px",
          padding: "25px",
          background: "#fff",
          boxShadow: "0 5px 25px rgba(0,0,0,0.04)"
        }}
      >

        <div style={{ marginBottom: "25px" }}>
          <h2 style={{ color: "#17251f", marginBottom: "8px" }}>
            <FaClipboardList /> Orders Management
          </h2>

          <p style={{ color: "#888", fontSize: "13px" }}>
            View customer orders and update their status.
          </p>
        </div>

        {loadingOrders ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (

          <div style={{ textAlign: "center", padding: "40px 10px" }}>
            <FaClipboardList
              style={{ fontSize: "40px", color: "#aaa" }}
            />
            <h3 style={{ color: "#17251f", marginTop: "15px" }}>
              No Orders Yet
            </h3>
            <p style={{ color: "#888" }}>
              Customer orders will appear here after checkout.
            </p>
          </div>

        ) : (

          <div style={{ display: "grid", gap: "20px" }}>

            {orders.map((order) => (
              <div
                key={order._id}
                style={{
                  border: "1px solid #e8e5df",
                  padding: "20px",
                  display: "grid",
                  gap: "15px"
                }}
              >

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "12px"
                  }}
                >
                  <div>
                    <span style={{ color: "#a17b4b", fontSize: "12px" }}>
                      ORDER ID
                    </span>

                    <h3 style={{ color: "#17251f", margin: "5px 0" }}>
                      {order.orderId}
                    </h3>

                    <p style={{ color: "#888", fontSize: "12px" }}>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : "Date unavailable"}
                    </p>
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "7px",
                        fontSize: "12px"
                      }}
                    >
                      Update Status
                    </label>

                    <select
                      value={order.status || "Order Placed"}
                      onChange={(e) =>
                        updateOrderStatus(order._id, e.target.value)
                      }
                      style={{
                        padding: "10px",
                        border: "1px solid #ddd",
                        minWidth: "150px",
                        background: "#fff"
                      }}
                    >
                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    background: "#f8f7f3",
                    padding: "15px"
                  }}
                >
                  <h4 style={{ marginBottom: "10px", color: "#17251f" }}>
                    Customer Details
                  </h4>

                  <p>{order.customer?.name}</p>
                  <p>{order.customer?.email}</p>
                  <p>{order.customer?.phone}</p>
                  <p>
                    {order.customer?.address}, {order.customer?.city} -{" "}
                    {order.customer?.pincode}
                  </p>
                </div>

                <div>
                  <h4 style={{ marginBottom: "12px", color: "#17251f" }}>
                    Ordered Products
                  </h4>

                  {(order.products || []).map((product, index) => (
                    <div
                      key={`${product.productId || product.name}-${index}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "10px 0",
                        borderBottom: "1px solid #eee"
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{
                          width: "55px",
                          height: "55px",
                          objectFit: "cover"
                        }}
                      />

                      <div>
                        <strong>{product.name}</strong>

                        <p style={{ color: "#888", fontSize: "12px" }}>
                          Quantity: {product.quantity || 1}
                        </p>

                        <p style={{ color: "#888", fontSize: "12px" }}>
                          ₹{product.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "10px"
                  }}
                >
                  <strong style={{ color: "#17251f" }}>
                    Total Amount
                  </strong>

                  <h3 style={{ color: "#a17b4b" }}>
                    ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                  </h3>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </section>
  );
}

export default Admin;
