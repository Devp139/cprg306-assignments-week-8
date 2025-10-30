"use client";

import { useEffect, useState } from "react";


async function fetchMealIdeas(ingredient) {
  if (!ingredient) return [];
  try {
    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
      ingredient
    )}`;
    const res = await fetch(url);
    const data = await res.json();
    return Array.isArray(data?.meals) ? data.meals : [];
  } catch {
    return [];
  }
}

export default function MealIdeas({ ingredient }) {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    (async () => {
      const ideas = await fetchMealIdeas(ingredient);
      setMeals(ideas);
    })();
  }, [ingredient]);

  return (
    <div
      style={{
        background: "#f3f6fb",
        border: "1px solid #d8dee9",
        borderRadius: 6,
        padding: 16,
      }}
    >
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
        Meal ideas (select an item)
      </h2>
      <p style={{ color: "#6b7280", marginTop: 8 }}>
        {!ingredient ? "Choose an item to see ideas." :
         meals.length === 0 ? "No ideas found. Try another item." :
         " "}
      </p>

      {ingredient && meals.length > 0 && (
        <ul
          style={{
            display: "grid",
            gap: 8,
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            padding: 0,
            marginTop: 8,
            listStyle: "none",
          }}
        >
          {meals.map((m) => (
            <li
              key={m.idMeal}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: 6,
                padding: 8,
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "#ffffff",
              }}
            >
              <img
                src={m.strMealThumb}
                alt={m.strMeal}
                width={44}
                height={44}
                style={{ borderRadius: 4, objectFit: "cover" }}
              />
              <span style={{ fontSize: 14 }}>{m.strMeal}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

