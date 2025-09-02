import { useState } from "react";
import ProductInfo from "../productinfo/ProductInfo.jsx";

export default function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Mouse", price: 250 },
    { id: 2, name: "Keyboard", price: 450 },
    { id: 3, name: "Headset", price: 800 },
  ]);

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Products</h2>
      <ProductInfo products={products} onDelete={handleDelete} />

      {products.length === 0 && (
        <p style={{ marginTop: "1rem" }}>No products.</p>
      )}
    </div>
  );
}
