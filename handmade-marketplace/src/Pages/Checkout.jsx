import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function placeOrder(e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const order = {
      id: Date.now(),
      name,
      phone,
      address,
      payment,
      items: cart,
      total,
      date: new Date().toLocaleString(),
      status: "Pending"
    };

    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...orders, order])
    );

    clearCart();

    alert("Order placed successfully!");
    navigate("/");
  }

  return (
    <section className="auth-container">
      <div className="auth-card">
        <span className="eyebrow">Secure checkout</span>
        <h1>Delivery details</h1>
        <p>Order total: ₹{total.toLocaleString("en-IN")}</p>
        <form onSubmit={placeOrder}>
          <input type="text" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} required />
          <input type="tel" placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} pattern="[0-9]{10}" required />
          <textarea placeholder="Delivery address" value={address} onChange={e => setAddress(e.target.value)} required />
          <select value={payment} onChange={e => setPayment(e.target.value)}>
            <option>Cash on Delivery</option>
            <option>UPI (Demo Only)</option>
          </select>
          <button type="submit">Place order</button>
        </form>
      </div>
    </section>
  );
}

export default Checkout;