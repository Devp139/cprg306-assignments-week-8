"use client";

import { useState } from "react";
import NewItem from "./new-item";
import ItemList from "./item-list";
import MealIdeas from "./meal-ideas";
import itemsData from "./items.json";

export default function Page() {
  const [items, setItems] = useState(itemsData);
  const [sortBy, setSortBy] = useState("name");
  const [selectedItemName, setSelectedItemName] = useState("");

  function handleAddItem(newItem) {
    setItems((prev) => [...prev, newItem]);
  }

 
  function cleanName(raw) {
    if (!raw) return "";
    const base = raw.split(",")[0]; 
    const noEmoji = base.replace(
      /[\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF][\uDC00-\uDFFF]/g,
      ""
    );
    return noEmoji.trim();
  }

  function handleItemSelect(item) {
    setSelectedItemName(cleanName(item?.name));
  }

  const sortedItems = [...items].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "category") return a.category.localeCompare(b.category);
    return 0;
  });

  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
        Shopping List + Meal Ideas
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          alignItems: "start",
        }}
      >
        {/* LEFT column */}
        <div>
          <NewItem onAddItem={handleAddItem} />

          <div style={{ margin: "10px 0", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#374151" }}>Sort by:</span>
            <button
              onClick={() => setSortBy("name")}
              style={{
                background: sortBy === "name" ? "#3b82f6" : "#e5e7eb",
                color: sortBy === "name" ? "#ffffff" : "#111827",
                border: "1px solid #cbd5e1",
                borderRadius: 6,
                padding: "6px 12px",
                fontWeight: 600,
              }}
            >
              Name
            </button>
            <button
              onClick={() => setSortBy("category")}
              style={{
                background: sortBy === "category" ? "#3b82f6" : "#e5e7eb",
                color: sortBy === "category" ? "#ffffff" : "#111827",
                border: "1px solid #cbd5e1",
                borderRadius: 6,
                padding: "6px 12px",
                fontWeight: 600,
              }}
            >
              Category
            </button>
          </div>

          <ItemList items={sortedItems} onItemSelect={handleItemSelect} />
        </div>

        {/* RIGHT column */}
        <div>
          <MealIdeas ingredient={selectedItemName} />
        </div>
      </div>
    </main>
  );
}




