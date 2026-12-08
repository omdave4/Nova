
import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>NOVA<span>.</span></h2>
          <p>
            Discover thoughtfully selected products
            that bring style and creativity into your life.
          </p>

          <div className="footer-socials">
            <FaInstagram />
            <FaFacebookF />
            <FaPinterestP />
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@novastore.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 NOVA STORE. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
