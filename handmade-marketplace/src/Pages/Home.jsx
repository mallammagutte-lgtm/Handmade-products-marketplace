import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Luna Pearl Necklace",
    category: "Jewellery",
    price: 1499,
    description: "Hand-strung freshwater pearls and gold-filled details.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 2,
    name: "Artisan Clay Vase",
    category: "Home Decor",
    price: 1299,
    description: "Wheel-thrown stoneware with a soft satin glaze.",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 3,
    name: "Market Day Crochet",
    category: "Bags",
    price: 1799,
    description: "A roomy hand-crochet tote finished in natural cotton.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Fig & Cedar Candle",
    category: "Home Decor",
    price: 899,
    description: "Small-batch soy wax with notes of fig and cedar.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85"
  }
];

export { products };

function Home() {
  const { addToCart } = useCart();

  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">Handmade, with intention</span>
          <h1>Objects with a story,<br />made for everyday life.</h1>
          <p>Discover distinctive pieces shaped by skilled hands and sourced directly from independent makers.</p>
          <div className="hero-actions">
            <Link to="/products" className="primary-button">Shop the collection <ArrowRight size={18} /></Link>
            <Link to="/seller" className="text-button">Meet our makers</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1400&q=90" alt="Artisan shaping a handmade ceramic piece" />
          <div className="hero-note">
            <Sparkles size={20} />
            <div><strong>Made slowly</strong><span>One-of-a-kind craftsmanship</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Marketplace benefits">
        <div><Truck size={20} /><span><strong>Free delivery</strong><small>On orders over ₹999</small></span></div>
        <div><ShieldCheck size={20} /><span><strong>Secure shopping</strong><small>Protected checkout</small></span></div>
        <div><Sparkles size={20} /><span><strong>Authentic craft</strong><small>Direct from artisans</small></span></div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">Browse the collection</span><h2>Shop by category</h2></div>
          <Link to="/products" className="text-link">View all <ArrowRight size={16} /></Link>
        </div>
        <div className="categories">
          {[
            ["Jewellery", "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=85"],
            ["Home Decor", "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85"],
            ["Bags", "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=700&q=85"],
            ["Art & Crafts", "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=85"]
          ].map(([category, image]) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="category-card"
            >
              <img src={image} alt="" />
              <span>{category}<ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section featured-section">
        <div className="section-heading">
          <div><span className="eyebrow">Curated this week</span><h2>Featured finds</h2></div>
          <Link to="/products" className="text-link">See more <ArrowRight size={16} /></Link>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;