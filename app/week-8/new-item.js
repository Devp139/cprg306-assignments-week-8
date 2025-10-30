"use client";

import { useState } from "react";

export default function NewItem({ onAddItem }) {
  
  const [item, setItem] = useState({ name: "", quantity: 1, category: "produce" });
  const clampQty = (n) => Math.min(20, Math.max(1, Number(n) || 1));
  const update = (k, v) => setItem((p) => ({ ...p, [k]: v }));

  function handleSubmit(e) {
    e.preventDefault();
    const newItem = {
      id: Math.random().toString(36).slice(2, 9),
      name: item.name.trim(),
      quantity: clampQty(item.quantity),
      category: item.category,
    };
    onAddItem?.(newItem);
    setItem({ name: "", quantity: 1, category: "produce" });
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 6,
        padding: 16,
      }}
    >
      <label htmlFor="name" style={{ display: "block", fontWeight: 600 }}>
        Item Name
      </label>
      <input
        id="name"
        type="text"
        placeholder="e.g., milk, 4 L 🥛"
        value={item.name}
        onChange={(e) => update("name", e.target.value)}
        required
        style={{
          width: "100%",
          border: "1px solid #cbd5e1",
          borderRadius: 6,
          padding: "10px 12px",
          marginTop: 6,
          marginBottom: 14,
        }}
      />

      <div style={{ marginBottom: 12 }}>
        <div style={{ fontWeight: 600 }}>Quantity (1–20)</div>
        <div style={{ fontSize: 13, margin: "6px 0" }}>Current: {item.quantity}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            type="button"
            onClick={() => update("quantity", clampQty(item.quantity - 1))}
            style={{
              background: "#e5e7eb",
              border: "1px solid #cbd5e1",
              borderRadius: 6,
              padding: "6px 10px",
            }}
          >
            −
          </button>
          <button
            type="button"
            onClick={() => update("quantity", clampQty(item.quantity + 1))}
            style={{
              background: "#3b82f6",
              color: "white",
              border: "1px solid #2563eb",
              borderRadius: 6,
              padding: "6px 10px",
            }}
          >
            +
          </button>
        </div>
      </div>

      <label htmlFor="cat" style={{ display: "block", fontWeight: 600 }}>
        Category
      </label>
      <select
        id="cat"
        value={item.category}
        onChange={(e) => update("category", e.target.value)}
        style={{
          marginTop: 6,
          border: "1px solid #cbd5e1",
          borderRadius: 6,
          padding: "8px 10px",
        }}
      >
        <option value="produce">Produce</option>
        <option value="dairy">Dairy</option>
        <option value="bakery">Bakery</option>
        <option value="meat">Meat</option>
        <option value="household">Household</option>
        <option value="canned goods">Canned goods</option>
        <option value="dry goods">Dry goods</option>
        <option value="other">Other</option>
      </select>

      <button
        type="submit"
        style={{
          marginTop: 12,
          width: "100%",
          background: "#22c55e",
          color: "white",
          border: "1px solid #16a34a",
          borderRadius: 6,
          padding: "10px 12px",
          fontWeight: 600,
        }}
      >
        Add Item
      </button>
    </form>
  );
}


