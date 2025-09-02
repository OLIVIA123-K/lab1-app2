export default function ProductInfo({ products, onDelete }) {
  if (!Array.isArray(products)) return null;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {products.map((p) => (
        <li
          key={p.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            padding: "0.5rem 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <div>
            <strong>{p.name}</strong>
            <div>Price: {p.price} EGP</div>
          </div>

          <button onClick={() => onDelete(p.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
