import { useParams } from "react-router-dom";
import { products } from "./Home";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(item => item.id === Number(id));

  if (!product) {
    return <h2 className="section">Product not found.</h2>;
  }

  return (
    <section className="details-page">
      <img src={product.image} alt={product.name} />
      <div className="details-info">
        <span className="category">{product.category}</span>
        <h1>{product.name}</h1>
        <div className="details-price">₹{product.price.toLocaleString("en-IN")}</div>
        <p className="details-description">{product.description} Made slowly and finished by hand, each piece carries subtle variations that make it uniquely yours.</p>
        <div className="details-actions">
          <button className="primary-button" onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;