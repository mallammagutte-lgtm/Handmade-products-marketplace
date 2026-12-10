import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "./Home";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Products() {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="page-section">
      <div className="shop-header">
        <div>
          <span className="eyebrow">The marketplace</span>
          <h1>Explore handmade</h1>
          <p>{filteredProducts.length} thoughtfully crafted pieces</p>
        </div>
        <div className="shop-tools">
          <input
            className="search-input"
            type="search"
            placeholder="Search products"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select
            className="search-input"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Jewellery">Jewellery</option>
            <option value="Home Decor">Home Decor</option>
            <option value="Bags">Bags</option>
            <option value="Art & Crafts">Art & Crafts</option>
          </select>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </section>
  );
}

export default Products;