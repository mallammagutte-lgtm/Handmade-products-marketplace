import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="product-info">
        <span className="category">{product.category}</span>
        <Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link>
        <p>{product.description}</p>
        <div className="product-footer">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <button className="add-button" onClick={() => onAddToCart(product)} aria-label={`Add ${product.name} to cart`}>
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
