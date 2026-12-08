
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import "./Auth.css";

function Account() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleRegister(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("novaUsers") || "[]"
    );

    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (existingUser) {
      alert("This email is already registered!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password
    };

    localStorage.setItem(
      "novaUsers",
      JSON.stringify([...users, newUser])
    );

    alert("Account created successfully! Please login.");

    setActiveTab("login");

    setFormData({
      name: "",
      email: formData.email,
      password: "",
      confirmPassword: ""
    });
  }

  function handleLogin(e) {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("novaUsers") || "[]"
    );

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === formData.email.toLowerCase() &&
        item.password === formData.password
    );

    if (!user) {
      alert("Invalid email or password!");
      return;
    }

    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email
    };

    localStorage.setItem(
      "novaCurrentUser",
      JSON.stringify(loggedInUser)
    );

    // Update Navbar after successful login
    window.dispatchEvent(new Event("novaAuthChanged"));

    alert("Login successful!");

    navigate("/");
  }

  return (
    <section className="auth-section">

      <div className="auth-card account-card">

        <div className="auth-heading">
          <span>NOVA STORE</span>
          <h1>Welcome to NOVA</h1>
          <p>Discover your style. Enjoy your shopping.</p>
        </div>

        <div className="account-tabs">

          <button
            type="button"
            className={activeTab === "login" ? "active" : ""}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>

          <button
            type="button"
            className={activeTab === "register" ? "active" : ""}
            onClick={() => setActiveTab("register")}
          >
            Create Account
          </button>

        </div>

        {activeTab === "login" ? (

          <form onSubmit={handleLogin}>

            <h3 className="account-form-title">
              Login to Your Account
            </h3>

            <label>Email Address</label>

            <div className="auth-input">
              <FaEnvelope />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <label>Password</label>

            <div className="auth-input">
              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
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

            <button type="submit" className="auth-submit">
              Login
            </button>

            <p className="auth-switch">
              New to NOVA?{" "}
              <button
                type="button"
                onClick={() => setActiveTab("register")}
              >
                Create an Account
              </button>
            </p>

          </form>

        ) : (

          <form onSubmit={handleRegister}>

            <h3 className="account-form-title">
              Create Your Account
            </h3>

            <label>Full Name</label>

            <div className="auth-input">
              <FaUser />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <label>Email Address</label>

            <div className="auth-input">
              <FaEnvelope />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <label>Password</label>

            <div className="auth-input">
              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                minLength="6"
                required
              />
            </div>

            <label>Confirm Password</label>

            <div className="auth-input">
              <FaLock />

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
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

            <button type="submit" className="auth-submit">
              Create Account
            </button>

            <p className="auth-switch">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setActiveTab("login")}
              >
                Login
              </button>
            </p>

          </form>

        )}

      </div>

    </section>
  );
}

export default Account;
