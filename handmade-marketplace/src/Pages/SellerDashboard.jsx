import { useState } from "react";

function SellerDashboard() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Jewellery");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const [myProducts, setMyProducts] = useState(
    JSON.parse(localStorage.getItem("sellerProducts")) || []
  );

  function addProduct(e) {
    e.preventDefault();

    const product = {
      id: Date.now(),
      name,
      price: Number(price),
      category,
      description,
      image: image || "https://placehold.co/400x300?text=Handmade",
      seller: "Local Seller"
    };

    const updated = [...myProducts, product];

    setMyProducts(updated);
    localStorage.setItem("sellerProducts", JSON.stringify(updated));

    setName("");
    setPrice("");
    setDescription("");
    setImage("");

    alert("Product added successfully!");
  }

  function deleteProduct(id) {
    const updated = myProducts.filter(p => p.id !== id);

    setMyProducts(updated);
    localStorage.setItem("sellerProducts", JSON.stringify(updated));
  }

  return (
    <section className="page-section">
      <div className="shop-header">
        <div><span className="eyebrow">Seller studio</span><h1>Manage your collection</h1></div>
      </div>
      <div className="seller-layout">
        <form className="seller-form" onSubmit={addProduct}>
          <h2>Add a new piece</h2>

        <input
          placeholder="Product Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Product Price"
          min="1"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option>Jewellery</option>
          <option>Home Decor</option>
          <option>Bags</option>
          <option>Art & Crafts</option>
        </select>

        <textarea
          placeholder="Product Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />

        <input
          type="url"
          placeholder="Product Image URL"
          value={image}
          onChange={e => setImage(e.target.value)}
        />

        <button type="submit">Add Product</button>
        </form>
        <div className="seller-products">
          <h2>My products</h2>
          <div className="product-grid">
        {myProducts.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>₹{product.price.toLocaleString("en-IN")}</p>
              <button className="remove-btn" onClick={() => deleteProduct(product.id)}>Delete product</button>
            </div>
          </div>
        ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SellerDashboard;