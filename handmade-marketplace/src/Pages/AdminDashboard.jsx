function AdminDashboard() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const products = JSON.parse(localStorage.getItem("sellerProducts")) || [];

  function deleteUser(email) {
    const updated = users.filter(user => user.email !== email);

    localStorage.setItem("users", JSON.stringify(updated));
    alert("User deleted. Refresh the page.");
  }

  function updateOrder(id) {
    const updated = orders.map(order =>
      order.id === id
        ? { ...order, status: "Completed" }
        : order
    );

    localStorage.setItem("orders", JSON.stringify(updated));
    alert("Order status updated. Refresh the page.");
  }

  return (
    <section className="page-section">
      <div className="shop-header">
        <div><span className="eyebrow">Administration</span><h1>Marketplace overview</h1></div>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{users.length}</h2>
          <p>Total Users</p>
        </div>

        <div className="stat-card">
          <h2>{products.length}</h2>
          <p>Total Products</p>
        </div>

        <div className="stat-card">
          <h2>{orders.length}</h2>
          <p>Total Orders</p>
        </div>
      </div>

      <h2>Manage Users</h2>

      {users.map(user => (
        <div className="admin-item" key={user.email}>
          <p>{user.name} – {user.email} ({user.role})</p>
          <button onClick={() => deleteUser(user.email)}>
            Delete
          </button>
        </div>
      ))}

      <h2>Manage Products</h2>

      {products.map(product => (
        <div className="admin-item" key={product.id}>
          <p>{product.name} – ₹{product.price}</p>
        </div>
      ))}

      <h2>Manage Orders</h2>

      {orders.map(order => (
        <div className="admin-item" key={order.id}>
          <div>
            <p>Order #{order.id}</p>
            <p>Customer: {order.name}</p>
            <p>Total: ₹{order.total}</p>
            <p>Status: {order.status}</p>
          </div>

          <button
            onClick={() => updateOrder(order.id)}
            disabled={order.status === "Completed"}
          >
            Complete Order
          </button>
        </div>
      ))}
    </section>
  );
}

export default AdminDashboard;