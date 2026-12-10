import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, UserRound } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="brand" aria-label="Craftora home">
          <span className="brand-mark">C</span>
          <span>Craftora</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/seller">Sell</NavLink>
        </div>

        <div className="nav-actions">
          <Link to="/cart" className="icon-button" aria-label={`Cart with ${cartCount} items`}>
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          <Link to="/login" className="account-button">
            <UserRound size={18} />
            <span>Account</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;