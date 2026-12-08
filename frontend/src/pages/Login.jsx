
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import API from "../api/axios";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await API.post("/users/login", {
        email: email.trim().toLowerCase(),
        password
      });

      // Save JWT token
      localStorage.setItem("novaToken", response.data.token);

      // Save logged-in user details
      localStorage.setItem(
        "novaCurrentUser",
        JSON.stringify(response.data.user)
      );

      alert("Login successful!");

      navigate("/");
      window.location.reload();

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Invalid email or password!"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-card">

        <div className="auth-heading">
          <span>NOVA STORE</span>
          <h1>Welcome Back</h1>
          <p>Login to continue shopping with us.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>

          <div className="auth-input">
            <FaEnvelope />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <label>Password</label>

          <div className="auth-input">
            <FaLock />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <label className="show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show Password
          </label>

          <div className="forgot-password-link">
            <Link to="/forgot-password">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </div>
    </section>
  );
}

export default Login;
