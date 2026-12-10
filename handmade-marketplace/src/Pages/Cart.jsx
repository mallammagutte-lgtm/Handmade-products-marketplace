import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="page-section">
      <div className="shop-header">
        <div><span className="eyebrow">Your selection</span><h1>Shopping cart</h1></div>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Discover something made with care.</p>
          <Link to="/products" className="primary-button">Explore products</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>₹{item.price.toLocaleString("en-IN")} each</p>
                <div className="quantity">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="cart-item-actions">
                <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          </div>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div className="summary-row"><span>Subtotal</span><strong>₹{total.toLocaleString("en-IN")}</strong></div>
            <div className="summary-row"><span>Delivery</span><strong>{total >= 999 ? "Free" : "₹99"}</strong></div>
            <div className="summary-total"><span>Total</span><span>₹{(total >= 999 ? total : total + 99).toLocaleString("en-IN")}</span></div>
            <Link to="/checkout" className="primary-button">Proceed to checkout</Link>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;