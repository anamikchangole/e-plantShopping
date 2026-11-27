import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import { removeItem, updateQuantity } from './CartSlice.jsx';
import './CartItem.css';

function CartItem() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);
  const [checkoutNotice, setCheckoutNotice] = useState('');

  const totalPlants = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity <= 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  const handleDelete = (itemId) => {
    dispatch(removeItem(itemId));
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  const handleCheckout = () => {
    setCheckoutNotice('Coming Soon! Checkout functionality will be available shortly.');
  };

  return (
    <div className="cart-page">
      <Navbar />

      <main className="cart-main">
        <header className="cart-header">
          <h1>Shopping Cart</h1>
          <p>Review your selected houseplants and adjust quantities before checkout.</p>
        </header>

        <section className="cart-summary-card" aria-label="Shopping Cart Summary">
          <div className="summary-stat">
            <span className="summary-label">Total Plants in Cart</span>
            <span className="summary-value" data-testid="summary-total-plants">
              {totalPlants}
            </span>
          </div>
          <div className="summary-stat">
            <span className="summary-label">Total Cart Amount</span>
            <span className="summary-value summary-total" data-testid="summary-total-amount">
              ${totalCartAmount.toFixed(2)}
            </span>
          </div>
        </section>

        {checkoutNotice && (
          <div className="checkout-alert" role="status" aria-live="polite">
            {checkoutNotice}
          </div>
        )}

        {cartItems.length === 0 ? (
          <section className="empty-cart-card">
            <p className="empty-cart-message">Your shopping cart is empty.</p>
            <p className="empty-cart-total">Total Amount: $0.00</p>
            <button
              type="button"
              className="continue-shopping-btn"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </section>
        ) : (
          <>
            <section className="cart-items-list" aria-label="Cart Items">
              {cartItems.map((item) => {
                const itemSubtotal = item.price * item.quantity;
                return (
                  <article key={item.id} className="cart-item-card">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />

                    <div className="cart-item-details">
                      <h2 className="cart-item-name">{item.name}</h2>
                      <p className="cart-item-unit-price">
                        Unit Price: <strong>${item.price.toFixed(2)}</strong>
                      </p>

                      <div className="cart-item-controls">
                        <div className="quantity-selector" aria-label={`Quantity for ${item.name}`}>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => handleDecrement(item)}
                          >
                            -
                          </button>
                          <span className="qty-value" data-testid={`qty-${item.id}`}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => handleIncrement(item)}
                          >
                            +
                          </button>
                        </div>

                        <p className="cart-item-subtotal">
                          Total: <strong>${itemSubtotal.toFixed(2)}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="cart-item-actions">
                      <button
                        type="button"
                        className="delete-item-btn"
                        aria-label={`Delete ${item.name} from cart`}
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>

            <div className="cart-footer-actions">
              <button
                type="button"
                className="continue-shopping-btn"
                onClick={handleContinueShopping}
              >
                Continue Shopping
              </button>
              <button
                type="button"
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CartItem;
