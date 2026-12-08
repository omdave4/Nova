
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState(1);

  function handleEmailSubmit(e) {
    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("novaUsers") || "[]"
    );

    const userExists = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (!userExists) {
      alert("No account found with this email!");
      return;
    }

    setStep(2);
  }

  function handlePasswordReset(e) {
    e.preventDefault();

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("novaUsers") || "[]"
    );

    const updatedUsers = users.map((user) =>
      user.email.toLowerCase() === email.toLowerCase()
        ? { ...user, password: newPassword }
        : user
    );

    localStorage.setItem(
      "novaUsers",
      JSON.stringify(updatedUsers)
    );

    alert("Password reset successfully! Please login.");

    navigate("/account");
  }

  return (
    <section className="forgot-section">

      <div className="forgot-card">

        <div className="forgot-heading">
          <span>NOVA STORE</span>
          <h1>Forgot Password?</h1>
          <p>
            {step === 1
              ? "Enter your registered email address."
              : "Create a new password for your account."}
          </p>
        </div>

        {step === 1 ? (

          <form onSubmit={handleEmailSubmit}>

            <label>Email Address</label>

            <div className="forgot-input">
              <FaEnvelope />
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit">
              Continue
            </button>

          </form>

        ) : (

          <form onSubmit={handlePasswordReset}>

            <label>New Password</label>

            <div className="forgot-input">
              <FaLock />
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength="6"
                required
              />
            </div>

            <label>Confirm New Password</label>

            <div className="forgot-input">
              <FaLock />
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit">
              Reset Password
            </button>

          </form>

        )}

        <div className="forgot-back">
          <Link to="/account">Back to Login</Link>
        </div>

      </div>

    </section>
  );
}

export default ForgotPassword;
