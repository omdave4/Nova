
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaEnvelope,
  FaLock
} from "react-icons/fa";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    const adminEmail = "admin@novastore.com";
    const adminPassword = "nova123";

    if (
      email.trim().toLowerCase() === adminEmail &&
      password === adminPassword
    ) {
      localStorage.setItem("novaAdminLoggedIn", "true");

      alert("Admin Login Successful!");

      navigate("/admin");
    } else {
      alert("Invalid Admin Email or Password!");
    }
  }

  return (
    <section className="admin-login-section">
      <div className="admin-login-card">

        <div className="admin-login-icon">
          <FaUserShield />
        </div>

        <div className="admin-login-heading">
          <span>NOVA STORE</span>
          <h1>Admin Login</h1>
          <p>Sign in to manage your store.</p>
        </div>

        <form onSubmit={handleLogin}>
          <label>Admin Email</label>

          <div className="admin-login-input">
            <FaEnvelope />
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="admin-login-input">
            <FaLock />
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">
            Login to Dashboard
          </button>
        </form>

        <p className="admin-login-footer">
          Authorized Admin Access Only
        </p>

      </div>
    </section>
  );
}

export default AdminLogin;
