
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Truck
} from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const products = [
  // JEWELLERY
  {
    id: 1,
    name: "Luna Pearl Necklace",
    category: "Jewellery",
    price: 1499,
    description: "Hand-strung freshwater pearls and gold-filled details.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 5,
    name: "Bohemian Beaded Bracelet",
    category: "Jewellery",
    price: 499,
    description: "Beautiful handmade bracelet with colourful natural beads.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 6,
    name: "Traditional Oxidised Earrings",
    category: "Jewellery",
    price: 699,
    description: "Elegant handcrafted oxidised earrings for everyday style.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 7,
    name: "Floral Handmade Ring",
    category: "Jewellery",
    price: 399,
    description: "Delicate handmade floral ring with an artistic finish.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 8,
    name: "Elegant Charm Necklace",
    category: "Jewellery",
    price: 899,
    description: "A charming handcrafted necklace for special occasions.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85"
  },

  // HOME DECOR
  {
    id: 2,
    name: "Artisan Clay Vase",
    category: "Home Decor",
    price: 1299,
    description: "Wheel-thrown stoneware with a soft satin glaze.",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 4,
    name: "Fig & Cedar Candle",
    category: "Home Decor",
    price: 899,
    description: "Small-batch soy wax with notes of fig and cedar.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 9,
    name: "Macrame Wall Hanging",
    category: "Home Decor",
    price: 1099,
    description: "Beautiful handmade cotton macrame wall decoration.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 10,
    name: "Wooden Craft Showpiece",
    category: "Home Decor",
    price: 799,
    description: "Handcrafted wooden decorative piece for your home.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 11,
    name: "Decorative Ceramic Planter",
    category: "Home Decor",
    price: 699,
    description: "Handmade ceramic planter for indoor plants.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85"
  },

  // BAGS
  {
    id: 3,
    name: "Market Day Crochet",
    category: "Bags",
    price: 1799,
    description: "A roomy hand-crochet tote finished in natural cotton.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 12,
    name: "Handwoven Jute Bag",
    category: "Bags",
    price: 999,
    description: "Eco-friendly handmade jute bag for daily shopping.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 13,
    name: "Traditional Embroidered Bag",
    category: "Bags",
    price: 1299,
    description: "Beautifully embroidered bag with traditional patterns.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 14,
    name: "Crochet Sling Bag",
    category: "Bags",
    price: 899,
    description: "Lightweight handmade crochet sling bag.",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 15,
    name: "Handmade Cotton Tote",
    category: "Bags",
    price: 749,
    description: "Reusable cotton tote bag with a minimal design.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85"
  },

  // ART & CRAFTS
  {
    id: 16,
    name: "Hand Painted Canvas",
    category: "Art & Crafts",
    price: 1499,
    description: "Original handmade canvas artwork for your living space.",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 17,
    name: "Decorative Clay Sculpture",
    category: "Art & Crafts",
    price: 899,
    description: "Unique handcrafted clay sculpture made by skilled artisans.",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 18,
    name: "Handmade Paper Art",
    category: "Art & Crafts",
    price: 499,
    description: "Creative paper artwork made with traditional techniques.",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 19,
    name: "Handcrafted Wooden Frame",
    category: "Art & Crafts",
    price: 699,
    description: "Artistic wooden photo frame with handmade detailing.",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85"
  },
  {
    id: 20,
    name: "Traditional Pottery Art",
    category: "Art & Crafts",
    price: 1199,
    description: "Beautiful traditional pottery crafted by hand.",
    image: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=900&q=85"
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
          <h1>
            Objects with a story,<br />
            made for everyday life.
          </h1>
          <p>
            Discover distinctive pieces shaped by skilled hands
            and sourced directly from independent makers.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="primary-button">
              Shop the collection <ArrowRight size={18} />
            </Link>
            <Link to="/seller" className="text-button">
              Meet our makers
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1400&q=90"
            alt="Artisan shaping a handmade ceramic piece"
          />
          <div className="hero-note">
            <Sparkles size={20} />
            <div>
              <strong>Made slowly</strong>
              <span>One-of-a-kind craftsmanship</span>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Marketplace benefits">
        <div>
          <Truck size={20} />
          <span>
            <strong>Free delivery</strong>
            <small>On orders over ₹999</small>
          </span>
        </div>
        <div>
          <ShieldCheck size={20} />
          <span>
            <strong>Secure shopping</strong>
            <small>Protected checkout</small>
          </span>
        </div>
        <div>
          <Sparkles size={20} />
          <span>
            <strong>Authentic craft</strong>
            <small>Direct from artisans</small>
          </span>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Browse the collection</span>
            <h2>Shop by category</h2>
          </div>
          <Link to="/products" className="text-link">
            View all <ArrowRight size={16} />
          </Link>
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
              <img src={image} alt={category} />
              <span>
                {category} <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="content-section featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Curated this week</span>
            <h2>Featured finds</h2>
          </div>
          <Link to="/products" className="text-link">
            See more <ArrowRight size={16} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => (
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
