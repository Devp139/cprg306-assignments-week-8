"use client";

import Item from "./item";

export default function ItemList({ items, onItemSelect }) {
  return (
    <ul style={{ padding: 0, margin: 0, display: "grid", gap: 12 }}>
      {items.map((it) => (
        <Item key={it.id} {...it} onSelect={() => onItemSelect?.(it)} />
      ))}
    </ul>
  );
}




