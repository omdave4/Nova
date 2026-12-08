
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaHeart,
  FaShoppingBag,
  FaUser,
  FaSignOutAlt
} from "react-icons/fa";
import "./Navbar.css";

function Navbar({ cartCount }) {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(
      localStorage.getItem("novaCurrentUser") || "null"
    );
  });

  useEffect(() => {
    function updateUser() {
      setCurrentUser(
        JSON.parse(
          localStorage.getItem("novaCurrentUser") || "null"
        )
      );
    }

    window.addEventListener("novaAuthChanged", updateUser);

    return () => {
      window.removeEventListener("novaAuthChanged", updateUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("novaCurrentUser");

    setCurrentUser(null);

    window.dispatchEvent(new Event("novaAuthChanged"));

    navigate("/account");
  }

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        NOVA<span>.</span>
      </Link>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/orders">My Orders</Link></li>
        <li><Link to="/admin-login">Admin</Link></li>
      </ul>

      <div className="nav-icons">

        <Link to="/search" className="nav-action" title="Search">
          <FaSearch />
        </Link>

        <Link to="/wishlist" className="nav-action" title="Wishlist">
          <FaHeart />
        </Link>

        {currentUser ? (
          <div className="account-dropdown">

            <button className="account-user-btn">
              <FaUser />
              <span>{currentUser.name}</span>
            </button>

            <div className="account-dropdown-menu">
              <Link to="/profile">My Profile</Link>

              <button onClick={handleLogout}>
                <FaSignOutAlt />
                Logout
              </button>
            </div>

          </div>
        ) : (
          <Link to="/account" className="nav-action" title="Login">
            <FaUser />
          </Link>
        )}

        <Link to="/cart" className="cart-icon" title="Shopping Cart">
          <FaShoppingBag />
          <span>{cartCount}</span>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
