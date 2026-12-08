
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaSave, FaEdit } from "react-icons/fa";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("novaCurrentUser") || "null"
    );

    if (!user) {
      navigate("/account");
      return;
    }

    setCurrentUser(user);

    setFormData({
      name: user.name || "",
      email: user.email || ""
    });
  }, [navigate]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleUpdate(e) {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Please fill all fields!");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("novaUsers") || "[]"
    );

    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === formData.email.toLowerCase() &&
        user.id !== currentUser.id
    );

    if (emailExists) {
      alert("This email is already registered!");
      return;
    }

    const updatedUser = {
      ...currentUser,
      name: formData.name.trim(),
      email: formData.email.trim()
    };

    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? { ...user, ...updatedUser }
        : user
    );

    localStorage.setItem(
      "novaUsers",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "novaCurrentUser",
      JSON.stringify(updatedUser)
    );

    setCurrentUser(updatedUser);
    setIsEditing(false);

    window.dispatchEvent(new Event("novaAuthChanged"));

    alert("Profile updated successfully!");
  }

  if (!currentUser) {
    return null;
  }

  return (
    <section className="profile-section">

      <div className="profile-heading">
        <span>NOVA STORE</span>
        <h1>My Profile</h1>
        <p>Manage your personal account information.</p>
      </div>

      <div className="profile-card">

        <div className="profile-top">
          <div className="profile-avatar">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{currentUser.name}</h2>
            <p>{currentUser.email}</p>
          </div>
        </div>

        <div className="profile-divider"></div>

        <div className="profile-form-heading">
          <h3>Personal Information</h3>

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
            >
              <FaEdit /> Edit Profile
            </button>
          )}
        </div>

        <form onSubmit={handleUpdate}>

          <label>Full Name</label>

          <div className="profile-input">
            <FaUser />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={!isEditing}
              required
            />
          </div>

          <label>Email Address</label>

          <div className="profile-input">
            <FaEnvelope />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditing}
              required
            />
          </div>

          {isEditing && (
            <div className="profile-actions">
              <button
                type="button"
                className="profile-cancel"
                onClick={() => {
                  setFormData({
                    name: currentUser.name,
                    email: currentUser.email
                  });
                  setIsEditing(false);
                }}
              >
                Cancel
              </button>

              <button type="submit" className="profile-save">
                <FaSave /> Save Changes
              </button>
            </div>
          )}

        </form>

      </div>

    </section>
  );
}

export default Profile;
