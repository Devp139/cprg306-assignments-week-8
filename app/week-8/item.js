"use client";

export default function Item({ name, quantity, category, onSelect }) {
  return (
    <li
      onClick={onSelect}
      title="Click to see meal ideas"
      style={{
        listStyle: "none",
        background: "#ffffff",
        border: "1px solid #cbd5e1",
        borderRadius: 6,
        padding: 12,
        cursor: "pointer",
      }}
    >
      <div style={{ fontWeight: 600 }}>{name}</div>
      <div style={{ fontSize: 13, color: "#374151", marginTop: 2 }}>
        Quantity: {quantity}
      </div>
      <div style={{ fontSize: 13, color: "#374151" }}>
        Category: {category.charAt(0).toUpperCase() + category.slice(1)}
      </div>
    </li>
  );
}


