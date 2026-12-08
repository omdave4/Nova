
import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart({
  cartItems,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
}) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <section className="cart-section">
      <div className="cart-heading">
        <span>YOUR SHOPPING</span>
        <h1>Shopping Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/shop">Continue Shopping</Link>
        </div>
      ) : (
        <div className="cart-container">

          <div className="cart-items">
            {cartItems.map((item) => {
              const stock = Number(item.stock ?? 0);
              const isMaxStock =
                stock > 0 && item.quantity >= stock;

              return (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <span>{item.category}</span>
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>

                    <div className="quantity-control">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        disabled={isMaxStock}
                      >
                        +
                      </button>
                    </div>

                    {isMaxStock && (
                      <p className="stock-warning">
                        Maximum available stock reached.
                      </p>
                    )}

                    <button
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Total Price</span>
              <strong>₹{totalPrice.toLocaleString("en-IN")}</strong>
            </div>

            <Link to="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>
          </div>

        </div>
      )}
    </section>
  );
}

export default Cart;
